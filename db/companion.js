const { normalize } = require('./catalog');
const authorNotes = require('./author-notes.json');

const INTRO = 'I can find books, authors and trails in Reader, explain how its features work, and show your own saved books or checkpoints. I cannot explain a chapter or plot scene yet.';
const link = (label, href) => ({ label, href });

module.exports = function createCompanion(db, trails) {
  const books = db.prepare(`SELECT b.id, b.title, a.id AS authorId, a.name AS author,
    a.where_to_start AS whereToStart FROM books b JOIN authors a ON a.id=b.author_id ORDER BY b.title, b.id`).all();
  const authors = db.prepare('SELECT id, name, where_to_start AS whereToStart FROM authors ORDER BY name, id').all();
  const genres = db.prepare('SELECT DISTINCT name FROM genres ORDER BY name').all().map(row => row.name);
  const moods = db.prepare('SELECT DISTINCT name FROM moods ORDER BY name').all().map(row => row.name);

  const contains = (haystack, needle) => normalize(haystack).includes(normalize(needle));
  const named = (question, entries, field) => entries
    .filter(row => normalize(row[field]).length > 2 && (` ${normalize(question)} `).includes(` ${normalize(row[field])} `))
    .sort((a, b) => normalize(b[field]).length - normalize(a[field]).length)[0];

  function subject(question) {
    return question.trim()
      .replace(/^(?:please\s+)?(?:is|are|do you have|have you got|does reader have|can i find|where (?:can i|do i) find|find|show me|tell me about|i (?:want|would like) to read|how (?:should|do) i (?:read|approach|start with)|make (?:me )?(?:a )?(?:reading )?plan (?:for|about)|plan (?:for|about))\s+/i, '')
      .replace(/\s+(?:in (?:the |your )?(?:reader )?(?:library|catalogue|catalog)|in reader|on reader|here|available)\??$/i, '')
      .replace(/[?!.,]+$/g, '').trim();
  }

  function bookAnswer(book, planning) {
    const authorLink = link(`About ${book.author}`, `/author.html?id=${book.authorId}`);
    return {
      kind: 'book',
      title: book.title,
      message: planning
        ? `${book.title} is in Reader. Open its page for a spoiler-free introduction, then start a checkpoint when you begin. Reader does not yet create a chapter-by-chapter plan for this book.`
        : `${book.title} by ${book.author} is in the Reader library.`,
      links: [link(`Open ${book.title}`, `/book/${book.id}`), authorLink, link('Browse books', '/books#discover')],
    };
  }

  function authorAnswer(author, planning) {
    const works = books.filter(book => book.authorId === author.id);
    const trail = trails.find(item => item.kind === 'Author' &&
      item.steps.some(step => step.bookKey[1] === author.name));
    const editedWorks = !trail && planning ? authorNotes[author.name]?.dossier?.crossBookView?.works || [] : [];
    const steps = editedWorks.map(item => {
      const book = works.find(row => normalize(row.title) === normalize(item.title));
      return book ? { title: book.title, text: item.focus, href: `/book/${book.id}` } : null;
    }).filter(Boolean);
    return {
      kind: 'author',
      title: author.name,
      message: trail
        ? `Reader has ${works.length} ${works.length === 1 ? 'book' : 'books'} by ${author.name} and an edited reading trail for this author.`
        : planning && steps.length
          ? `Reader has ${works.length} ${works.length === 1 ? 'book' : 'books'} by ${author.name}. Here is the author dossier’s edited route through ${steps.length} of them. You can start with any book.`
          : planning
          ? `Reader has ${works.length} ${works.length === 1 ? 'book' : 'books'} by ${author.name}. The author profile has where-to-start guidance; Reader does not yet have an edited trail or a reliable book order for this author.`
          : `${author.name} is in the Reader library with ${works.length} ${works.length === 1 ? 'book' : 'books'}.`,
      detail: !trail && planning && !steps.length ? author.whereToStart || null : null,
      steps,
      links: [link(`Explore ${author.name}`, `/author.html?id=${author.id}`),
        ...(trail ? [link(`Follow ${trail.title}`, `/trails/${trail.slug}`)] : []),
        ...(!trail && !steps.length ? works.slice(0, 3).map(book => link(book.title, `/book/${book.id}`)) : [])],
    };
  }

  function topicAnswer(topic, kind) {
    const filter = kind === 'genre' ? 'genres' : 'moods';
    const trail = trails.find(item => contains(`${item.title} ${item.audience} ${item.introduction}`, topic));
    return {
      kind: 'topic', title: topic,
      message: `Reader has ${kind === 'genre' ? 'a genre' : 'a mood'} filter for ${topic}. Browse matching books${trail ? ' or try the related edited trail' : ''}. A filter is a catalogue choice, not a personalized reading order.`,
      links: [link(`Browse ${topic} books`, `/books?${filter}=${encodeURIComponent(topic)}#discover`),
        ...(trail ? [link(trail.title, `/trails/${trail.slug}`)] : [])],
    };
  }

  function personal(question, userId) {
    const isTbr = /\b(tbr|to be read|saved books?|save a book|roll(?: a book)?)\b/i.test(question);
    const isReading = /\b(checkpoints?|currently reading|reading progress|resume|my place|my position|where (?:i|am i) (?:left|reading))\b/i.test(question);
    const isPicks = /\b(recommendations?|my interests|my preferences|my picks)\b/i.test(question);
    if (!isTbr && !isReading && !isPicks) return null;
    const destination = isTbr ? '/tbr' : isReading ? '/reading' : '/#app';
    if (!userId) return { kind: 'account', requiresLogin: true, title: 'Your reading space',
      message: `This information belongs to your account. Sign in to see ${isTbr ? 'your TBR' : isReading ? 'your checkpoints' : 'your recommendations'}; Reader will bring you back here.`,
      links: [link('Log in', `/login?next=${encodeURIComponent('/companion')}`),
        link('Create account', `/signup?next=${encodeURIComponent('/companion')}`),
        link('Learn about this feature', destination)] };
    if (isTbr) {
      const rows = db.prepare(`SELECT b.id, b.title, a.name AS author FROM user_tbr t
        JOIN books b ON b.id=t.book_id JOIN authors a ON a.id=b.author_id
        WHERE t.user_id=? ORDER BY t.created_at DESC, b.id DESC LIMIT 5`).all(userId);
      const count = db.prepare('SELECT count(*) AS n FROM user_tbr WHERE user_id=?').get(userId).n;
      return { kind: 'account', title: 'Your saved books',
        message: count ? `You have ${count} ${count === 1 ? 'book' : 'books'} on your TBR. Here are the most recently saved.` : 'Your TBR is empty. Open a book and choose Add to TBR to save it.',
        links: [link('Open your TBR', '/tbr'), link('Find a book', '/books#discover'),
          ...rows.map(row => link(`${row.title} by ${row.author}`, `/book/${row.id}`))] };
    }
    if (isReading) {
      const rows = db.prepare(`SELECT b.id, b.title, c.position_type AS type, c.position_value AS value
        FROM reading_checkpoints c JOIN books b ON b.id=c.book_id WHERE c.user_id=?
        ORDER BY c.updated_at DESC, b.id DESC LIMIT 5`).all(userId);
      const count = db.prepare('SELECT count(*) AS n FROM reading_checkpoints WHERE user_id=?').get(userId).n;
      return { kind: 'account', title: 'Your reading checkpoints',
        message: count ? `You have ${count} ${count === 1 ? 'book' : 'books'} in Currently reading. Open a book to resume or edit its place.` : 'No current books yet. Open a book and choose Start this book to make a checkpoint.',
        links: [link('Open Currently reading', '/reading'), link('Find a book', '/books#discover'),
          ...rows.map(row => link(`${row.title}${row.value ? ` — ${row.type} ${row.value}` : ' — no position saved'}`, `/book/${row.id}#reading-checkpoint`))] };
    }
    return { kind: 'account', title: 'Your recommendations',
      message: 'Your picks use saved interests, feedback, and optional filters for today. Open your recommendations to see the current choices and adjust your interests.',
      links: [link('See your picks', '/#app'), link('Browse all books', '/books#discover')] };
  }

  function answer({ question, userId = null, bookId = null }) {
    if (typeof question !== 'string' || !question.trim() || question.length > 240) {
      const error = new Error('Ask a question of 1–240 characters.'); error.status = 400; throw error;
    }
    if (bookId !== null && (!Number.isSafeInteger(bookId) || bookId < 1)) {
      const error = new Error('Invalid book context.'); error.status = 400; throw error;
    }
    const q = question.trim();
    const n = normalize(q);
    const planning = /\b(plan|path|approach|where to start|reading order|begin with)\b/i.test(q);
    if (/\b(how|what)\b/i.test(q) && /\b(roll|random pick)\b/i.test(q)) return {
      kind: 'guide', title: 'Roll a book',
      message: 'Save books to your TBR, then use Roll a book on the TBR page. It picks one saved book at random and does not remove it.',
      links: [link('Open TBR', '/tbr'), link('Find books to save', '/books#discover')] };
    if (/\b(how|what)\b/i.test(q) && /\b(save|tbr|to be read)\b/i.test(q) && !/\bmy (?:saved|tbr)\b/i.test(q)) return {
      kind: 'guide', title: 'Save a book',
      message: 'Open a book and choose Add to TBR. Your TBR is private to your account. Saving a book does not start a reading checkpoint.',
      links: [link('Find a book', '/books#discover'), link('Open TBR', '/tbr')] };
    if (/\b(how|what)\b/i.test(q) && /\b(resume|checkpoint|reading progress|my place)\b/i.test(q) && !/\bwhere (?:is|are) my\b/i.test(q)) return {
      kind: 'guide', title: 'Keep your place',
      message: 'Open a book and choose Start this book. You can save a chapter, page, or section and return through Currently reading to edit or clear it. Reader stores your place, not the book text or a completion percentage.',
      links: [link('Open Currently reading', '/reading'), link('Find a book', '/books#discover')] };
    const own = personal(q, userId);
    if (own && !/\b(author|book by|novel by|about the book)\b/i.test(q)) return own;
    if (/\b(log ?in|sign ?in|sign ?up|create (?:an? )?account|password|log ?out)\b/i.test(q)) {
      return { kind: 'guide', title: 'Account help',
        message: 'Log in to return to private features. Create an account if you are new, or use the password reset link on the login page.',
        links: [link('Log in', '/login?next=%2Fcompanion'), link('Create account', '/signup?next=%2Fcompanion'), link('Reset password', '/forgot-password')] };
    }
    if (/\b(filter|search|browse|find books)\b/i.test(q) && !/\b(author|by|trail|tbr|saved)\b/i.test(q) && n.length < 45) {
      return { kind: 'guide', title: 'Find books',
        message: 'Search the catalogue by title, author, place, genre, or mood. Combine filters and sort the results on the Books page.',
        links: [link('Search and filter books', '/books#discover'), link('Browse authors', '/authors.html'), link('Browse regions', '/regions.html')] };
    }
    const candidate = subject(q);
    const author = named(q, authors, 'name') || authors.find(row => normalize(row.name) === normalize(candidate));
    const book = named(q, books, 'title') || books.find(row => normalize(row.title) === normalize(candidate));
    const explicitAuthor = /\b(author|writer|books? by|approach)\b/i.test(q);
    const explicitBook = /\b(book|novel|read|chapter|plot|character)\b/i.test(q);
    if (author && (explicitAuthor || !book)) return authorAnswer(author, planning);
    if (book) {
      if (/\b(chapter|plot|character|scene|ending|explain|what happens|spoiler|structure)\b/i.test(q)) {
        return { kind: 'reading-help', title: book.title,
          message: `I found ${book.title}, but I cannot reliably explain a particular chapter or scene yet. Reader has a spoiler-free book page and reading notes; it does not have chapter-level source material for this question.`,
          links: [link(`Open ${book.title}`, `/book/${book.id}`), link('Save a checkpoint', `/book/${book.id}#reading-checkpoint`)] };
      }
      return bookAnswer(book, planning);
    }
    if (author) return authorAnswer(author, planning);
    const genre = genres.find(value => normalize(value) === normalize(candidate)) || genres.find(value => contains(q, value) && normalize(value).length > 3);
    const mood = moods.find(value => normalize(value) === normalize(candidate)) || moods.find(value => contains(q, value) && normalize(value).length > 3);
    if (genre || mood) return topicAnswer(genre || mood, genre ? 'genre' : 'mood');
    const trail = trails.find(item => contains(`${item.title} ${item.slug}`, candidate) || contains(q, item.title));
    if (trail) return { kind: 'trail', title: trail.title, message: trail.introduction,
      links: [link(`Open ${trail.title}`, `/trails/${trail.slug}`)] };
    if (/\b(trails?|reading paths?)\b/i.test(q)) return { kind: 'trail', title: 'Literary trails',
      message: 'Reader has four edited trails. Each offers a reading route and alternatives; checkpoints show your place, but following a trail does not mark it complete.',
      links: [link('Explore all trails', '/trails'), ...trails.map(item => link(item.title, `/trails/${item.slug}`))] };
    if (bookId !== null && /\b(this book|this title|current book|chapter|scene|character|plot)\b/i.test(q)) {
      const context = books.find(row => row.id === bookId);
      if (context && /\b(chapter|scene|character|plot)\b/i.test(q)) return {
        kind: 'reading-help', title: context.title,
        message: `I found ${context.title}, but I cannot reliably explain a particular chapter or scene yet. Reader has a spoiler-free book page and reading notes; it does not have chapter-level source material for this question.`,
        links: [link(`Open ${context.title}`, `/book/${context.id}`), link('Save a checkpoint', `/book/${context.id}#reading-checkpoint`)] };
      if (context) return bookAnswer(context, planning);
    }
    if (/\b(chapter|plot|character|scene|ending|explain|spoiler|structure)\b/i.test(q)) return {
      kind: 'reading-help', title: 'Questions while reading',
      message: 'I can guide you to a book page and its reading notes, but I cannot yet answer chapter or plot questions safely. Include a book title to open its page.',
      links: [link('Find the book', '/books#discover')] };
    const libraryQuestion = /\b(in (?:the |your )?(?:reader )?(?:library|catalogue|catalog)|in reader|on reader|do you have|is there|find)\b/i.test(q);
    return { kind: libraryQuestion ? 'not-found' : 'guide', title: libraryQuestion ? 'No match found' : 'How I can help',
      message: libraryQuestion ? `I could not find “${candidate}” in Reader’s current library. Try the catalogue search or check the spelling.` : INTRO,
      links: [link('Search books', `/books?q=${encodeURIComponent(candidate.slice(0, 100))}#discover`),
        link('Browse authors', '/authors.html'), link('Explore trails', '/trails')] };
  }

  return { answer };
};
