const normalize = value => String(value ?? '').normalize('NFKD').toLowerCase()
  .replace(/\p{M}+/gu, '').replace(/['‘’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

module.exports = function catalog(db, query, select) {
  const fail = message => { const error = new Error(message); error.status = 400; throw error; };
  const scalar = key => {
    if (query[key] !== undefined && typeof query[key] !== 'string') fail(`Invalid ${key}.`);
    return query[key] || '';
  };
  const pageValue = scalar('page') || '1';
  if (!/^[1-9]\d*$/.test(pageValue) || !Number.isSafeInteger(Number(pageValue)) || Number(pageValue) > 1000000) fail('Invalid page.');
  const sort = scalar('sort') || 'title-asc';
  const ordering = { 'title-asc': 'reader_normalize(b.title), b.id', 'title-desc': 'reader_normalize(b.title) DESC, b.id DESC', author: 'reader_normalize(a.name), reader_normalize(b.title), b.id' };
  if (!Object.hasOwn(ordering, sort)) fail('Invalid sort.');
  const term = scalar('q').trim();
  if (term.length > 300) fail('Search must be 300 characters or fewer.');
  const conditions = [], params = [];
  for (const [key, table, junction, column] of [['genres','genres','book_genres','genre_id'], ['moods','moods','book_moods','mood_id']]) {
    const names = [...new Set(scalar(key).split(',').map(v => v.trim()).filter(Boolean))];
    if (names.length > 50) fail(`Too many ${key}.`);
    for (const name of names) if (!db.prepare(`SELECT id FROM ${table} WHERE reader_normalize(name) = ?`).get(normalize(name))) fail(`Invalid ${key}: ${name}.`);
    if (names.length) {
      conditions.push(`EXISTS (SELECT 1 FROM ${junction} j JOIN ${table} t ON t.id = j.${column} WHERE j.book_id = b.id AND reader_normalize(t.name) IN (${names.map(() => '?').join(',')}))`);
      params.push(...names.map(normalize));
    }
  }
  for (const [key, column] of [['region','r.id'],['country','c.id'],['author','a.id']]) {
    const ids = [...new Set(scalar(key).split(',').filter(Boolean))];
    if (ids.length > 50 || ids.some(id => !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)))) fail(`Invalid ${key}.`);
    if (ids.length) { conditions.push(`${column} IN (${ids.map(() => '?').join(',')})`); params.push(...ids.map(Number)); }
  }
  if (normalize(term)) {
    conditions.push(`instr(reader_normalize(COALESCE(b.title,'') || ' ' || COALESCE(a.name,'') || ' ' || reader_catalog_description(b.title,a.name,b.description) || ' ' || COALESCE(c.name,'') || ' ' || COALESCE(r.name,'') || ' ' || COALESCE((SELECT group_concat(g.name, ' ') FROM book_genres bg JOIN genres g ON g.id=bg.genre_id WHERE bg.book_id=b.id),'') || ' ' || COALESCE((SELECT group_concat(m.name, ' ') FROM book_moods bm JOIN moods m ON m.id=bm.mood_id WHERE bm.book_id=b.id),'')), ?) > 0`);
    params.push(normalize(term));
  }
  const from = ` FROM books b JOIN authors a ON a.id=b.author_id LEFT JOIN book_content bc ON bc.book_id=b.id LEFT JOIN countries c ON c.id=a.country_id LEFT JOIN regions r ON r.id=c.region_id`;
  const where = conditions.length ? ` WHERE ${conditions.join(' AND ')}` : '';
  const total = db.prepare(`SELECT count(*) AS total ${from}${where}`).get(...params).total;
  const pages = Math.ceil(total / 24);
  const page = Math.min(Number(pageValue), Math.max(1, pages));
  const books = db.prepare(`${select}${from}${where} ORDER BY ${ordering[sort]} LIMIT ? OFFSET ?`).all(...params, 24, (page - 1) * 24);
  return { books, total, page, pageSize: 24, pages, sort };
};
module.exports.normalize = normalize;
