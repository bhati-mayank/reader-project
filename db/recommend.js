const db = require('./index.js');

function effortClass(value) {
  const text = String(value || '').trim();
  // The catalogue's repeated baseline copy does not establish effort for a work.
  if (!text || /^Approachable to moderate;|^The reading note offers a way into/i.test(text)) return null;
  if (/^(accessible|approachable|easy|gentle)\b/i.test(text)) return 'lighter';
  if (/^(very )?(challenging|demanding)\b|^moderate to (challenging|demanding)\b/i.test(text)) return 'challenging';
  return null;
}

function usableDescription(value) {
  const text = String(value || '').trim();
  return text.length >= 30 && !/^(a widely read work by|a defining play by|a landmark poetry collection by|a major work by|a classic work by)/i.test(text);
}

function getRecommendationChoices(userId, skippedIds = [], {moodId = null, effort = 'any'} = {}) {
  const skipped = [...new Set(skippedIds.map(Number).filter(id => Number.isSafeInteger(id) && id > 0))];
  const skipClause = skipped.length ? `AND b.id NOT IN (${skipped.map(() => '?').join(',')})` : '';
  const rows = db.prepare(`SELECT b.id, b.title, b.description, a.name AS author, a.id AS authorId, bc.difficulty,
      COALESCE(uai.score,0) AS authorScore,
      COALESCE((SELECT SUM(ugi.score) FROM book_genres bg JOIN user_genre_interest ugi
        ON ugi.genre_id=bg.genre_id AND ugi.user_id=? WHERE bg.book_id=b.id),0) AS genreScore,
      COALESCE((SELECT SUM(umi.score) FROM book_moods bm JOIN user_mood_interest umi
        ON umi.mood_id=bm.mood_id AND umi.user_id=? WHERE bm.book_id=b.id),0) AS moodScore,
      CASE WHEN ? IS NOT NULL AND EXISTS (SELECT 1 FROM book_moods bm WHERE bm.book_id=b.id AND bm.mood_id=?) THEN 1 ELSE 0 END AS presentMoodMatch
    FROM books b JOIN authors a ON a.id=b.author_id LEFT JOIN book_content bc ON bc.book_id=b.id
    LEFT JOIN user_author_interest uai ON uai.author_id=b.author_id AND uai.user_id=?
    WHERE b.id NOT IN (SELECT book_id FROM feedback WHERE user_id=?)
      AND b.id NOT IN (SELECT book_id FROM recommendation_deferrals WHERE user_id=? AND deferred_until > datetime('now'))
      ${skipClause}`)
    .all(userId,userId,moodId,moodId,userId,userId,userId,...skipped);
  if (!rows.length) return {choices:[], contextMessage:null};
  function group(sql) {
    const map = new Map();
    for (const row of db.prepare(sql).all()) {
      if (!map.has(row.book_id)) map.set(row.book_id, []);
      map.get(row.book_id).push({id:row.id,name:row.name});
    }
    return map;
  }
  const genres = group('SELECT bg.book_id, g.id, g.name FROM book_genres bg JOIN genres g ON g.id=bg.genre_id');
  const moods = group('SELECT bm.book_id, m.id, m.name FROM book_moods bm JOIN moods m ON m.id=bm.mood_id');
  const positiveGenres = new Set(db.prepare('SELECT genre_id AS id FROM user_genre_interest WHERE user_id=? AND score>0').all(userId).map(row => row.id));
  const positiveMoods = new Set(db.prepare('SELECT mood_id AS id FROM user_mood_interest WHERE user_id=? AND score>0').all(userId).map(row => row.id));
  const positiveAuthors = new Set(db.prepare('SELECT author_id AS id FROM user_author_interest WHERE user_id=? AND score>0').all(userId).map(row => row.id));
  const presentMood = moodId == null ? null : db.prepare('SELECT name FROM moods WHERE id=?').get(moodId)?.name || null;
  const all = rows.map(row => {
    const bookGenres = genres.get(row.id) || [], bookMoods = moods.get(row.id) || [];
    const signals = [];
    if (presentMood && row.presentMoodMatch) signals.push(`Tagged ${presentMood} for the mood you chose today`);
    if (positiveAuthors.has(row.authorId)) signals.push(`Your interest in ${row.author}`);
    for (const genre of bookGenres) if (positiveGenres.has(genre.id)) signals.push(`Your interest in ${genre.name}`);
    for (const mood of bookMoods) if (positiveMoods.has(mood.id)) signals.push(`Your interest in the ${mood.name} mood`);
    const profileScore = 2*row.authorScore + 3*row.genreScore + 2*row.moodScore;
    return {...row, genres:bookGenres, signals, effortClass:effortClass(row.difficulty),
      profileScore, score:profileScore+4*row.presentMoodMatch};
  });
  let pool = all;
  const contextMessages = [];
  if (presentMood) {
    const matching = pool.filter(book => book.presentMoodMatch);
    if (matching.length) pool = matching;
    else contextMessages.push(`No remaining books are tagged ${presentMood}; showing other matches.`);
  }
  if (effort !== 'any') {
    const matching = pool.filter(book => book.effortClass === effort);
    if (matching.length) pool = matching;
    else contextMessages.push(`No remaining books have reliable ${effort === 'lighter' ? 'lighter' : 'challenging'} effort information for this choice; showing the available matches.`);
  }
  pool.sort((a,b) => b.score-a.score || a.id-b.id);
  const choices = [], used = new Set();
  function add(book, role, label, extra = null) {
    if (!book || used.has(book.id)) return;
    used.add(book.id);
    const reasons = [...book.signals.slice(0,3)];
    if (extra) reasons.push(extra);
    if (!reasons.length) reasons.push('A starting point from the Reader catalogue; your saved interests do not yet distinguish this book.');
    choices.push({id:book.id,title:book.title,author:book.author,description:book.description,
      role,label,reasons,difficulty:book.effortClass ? book.difficulty : null});
  }
  const lead = effort === 'any' ? (pool.find(book => book.effortClass === 'lighter' && book.score >= pool[0].score - 3) || pool[0]) : pool[0];
  add(lead,'comfort',lead.effortClass === 'lighter' && lead.profileScore > 0 ? 'A comfortable choice' : lead.profileScore > 0 ? 'Closest match' : 'A starting point',
    effort !== 'any' && lead.effortClass === effort ? `The book page describes its reading effort as: ${lead.difficulty}` : null);
  if (effort !== 'lighter') {
    const stretch = pool.find(book => !used.has(book.id) && book.effortClass === 'challenging' && book.authorId !== lead.authorId);
    if (stretch) add(stretch,'stretch','A stretch',`The book page describes its reading effort as: ${stretch.difficulty}`);
  }
  const leadGenres = new Set(lead.genres.map(genre => genre.id));
  const surprise = pool.filter(book => !used.has(book.id) && book.score >= 0 && book.authorId !== lead.authorId && book.genres.length &&
      book.genres.every(genre => !leadGenres.has(genre.id)) && usableDescription(book.description))
    .sort((a,b) => b.score-a.score || a.id-b.id)[0];
  if (surprise) add(surprise,'surprise','A surprise',`A different direction from the lead choice: ${surprise.genres[0].name}.`);
  return {choices,contextMessage:contextMessages.join(' ') || null};
}

function getRecommendation(userId, skippedIds = [], context = {}) {
  return getRecommendationChoices(userId, skippedIds, context).choices[0];
}
getRecommendation.choices = getRecommendationChoices;
getRecommendation.effortClass = effortClass;
module.exports = getRecommendation;
