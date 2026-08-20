const db = require('./index.js');

const catalog = [
  [
    'Mystery',
    ['Agatha Christie'],
    ['Dark', 'Fast-Paced'],
    'And Then There Were None',
    'Ten strangers are invited to an isolated island where an unseen killer begins picking them off one by one.'
  ],
  [
    'Fantasy',
    ['N.K. Jemisin'],
    ['Dark', 'Mind-Bending'],
    'The Fifth Season',
    'A shattered world faces catastrophic climate upheaval while a mother searches for her missing daughter.'
  ],
  [
    'Science Fiction',
    ['Andy Weir'],
    ['Fast-Paced', 'Emotional'],
    'The Martian',
    'An astronaut stranded on Mars must survive through science, improvisation, and stubborn optimism.'
  ],
  [
    'Romance',
    ['Jane Austen'],
    ['Cozy', 'Emotional'],
    'Pride and Prejudice',
    'Wit, misunderstandings, family pressure, and an unexpectedly complicated love story.'
  ],
  [
    'Literary Fiction',
    ['Kazuo Ishiguro'],
    ['Emotional', 'Dark'],
    'Never Let Me Go',
    'Three friends grow up at an unusual school and gradually discover the disturbing truth about their lives.'
  ],
  [
    'Literary Fiction',
    ['John Steinbeck'],
    ['Emotional', 'Dark'],
    'The Grapes of Wrath',
    'A family travels west during the Great Depression, searching for dignity and a place to rebuild.'
  ],
  [
    'Literary Fiction',
    ['F. Scott Fitzgerald'],
    ['Emotional', 'Cozy'],
    'The Great Gatsby',
    'A mysterious millionaire throws lavish parties while longing for a past that cannot quite return.'
  ],
  [
    'Fantasy',
    ['J.R.R. Tolkien'],
    ['Cozy', 'Fast-Paced'],
    'The Hobbit',
    'A reluctant hobbit leaves home for an adventure involving dwarves, dragons, riddles, and treasure.'
  ],
  [
    'Science Fiction',
    ['Frank Herbert'],
    ['Dark', 'Mind-Bending'],
    'Dune',
    'A young heir is drawn into politics, prophecy, ecology, and rebellion on a desert planet.'
  ],
  [
    'Mystery',
    ['Arthur Conan Doyle'],
    ['Fast-Paced', 'Mind-Bending'],
    'The Hound of the Baskervilles',
    'Sherlock Holmes investigates a terrifying legend surrounding a family estate on the English moors.'
  ],
  [
    'Literary Fiction',
    ['Leo Tolstoy'],
    ['Emotional', 'Dark'],
    'Anna Karenina',
    'Love, society, family, and personal freedom collide in a sweeping Russian classic.'
  ],
  [
    'Fantasy',
    ['Ursula K. Le Guin'],
    ['Cozy', 'Mind-Bending'],
    'A Wizard of Earthsea',
    'A gifted young wizard learns that mastering power also means confronting his own shadow.'
  ],
  [
    'Science Fiction',
    ['Philip K. Dick'],
    ['Dark', 'Mind-Bending'],
    'Do Androids Dream of Electric Sheep?',
    'A bounty hunter questions identity and empathy in a future where artificial beings resemble humans.'
  ],
  [
    'Mystery',
    ['Raymond Chandler'],
    ['Dark', 'Fast-Paced'],
    'The Big Sleep',
    'Private detective Philip Marlowe gets tangled in a dangerous web of blackmail, secrets, and murder.'
  ],
  [
    'Romance',
    ['Emily Brontë'],
    ['Dark', 'Emotional'],
    'Wuthering Heights',
    'A consuming relationship unfolds across generations on the Yorkshire moors.'
  ],
  [
    'Literary Fiction',
    ['Albert Camus'],
    ['Dark', 'Mind-Bending'],
    'The Stranger',
    'An emotionally detached man confronts an absurd world and the consequences of his actions.'
  ],
  [
    'Science Fiction',
    ['Aldous Huxley'],
    ['Mind-Bending', 'Dark'],
    'Brave New World',
    'A highly controlled future society forces questions about freedom, pleasure, and what makes a human life meaningful.'
  ],
  [
    'Mystery',
    ['Daphne du Maurier'],
    ['Dark', 'Emotional'],
    'Rebecca',
    'A young woman enters a grand estate haunted by the memory of her husband’s first wife.'
  ]
];

const moods = [
  'Cozy',
  'Dark',
  'Fast-Paced',
  'Emotional',
  'Mind-Bending'
];

const genres = [
  ...new Set(catalog.map(book => book[0]))
];

const authors = [
  ...new Set(
    catalog.flatMap(book => book[1])
  )
];


// =========================
// INSERT BASIC DATA
// =========================

const insertGenre = db.prepare(`
  INSERT OR IGNORE INTO genres (name)
  VALUES (?)
`);

const insertMood = db.prepare(`
  INSERT OR IGNORE INTO moods (name)
  VALUES (?)
`);

const insertAuthor = db.prepare(`
  INSERT OR IGNORE INTO authors (name)
  VALUES (?)
`);


genres.forEach(genre => {
  insertGenre.run(genre);
});

moods.forEach(mood => {
  insertMood.run(mood);
});

authors.forEach(author => {
  insertAuthor.run(author);
});


// =========================
// HELPERS
// =========================

function getId(table, name) {
  const row = db.prepare(`
    SELECT id
    FROM ${table}
    WHERE name = ?
  `).get(name);

  if (!row) {
    throw new Error(
      `Could not find ${name} in ${table}.`
    );
  }

  return row.id;
}


// =========================
// BOOKS
// =========================

const findBook = db.prepare(`
  SELECT id
  FROM books
  WHERE title = ?
  AND author_id = ?
  LIMIT 1
`);

const insertBook = db.prepare(`
  INSERT INTO books (
    title,
    author_id,
    description
  )
  VALUES (?, ?, ?)
`);

const addGenre = db.prepare(`
  INSERT OR IGNORE INTO book_genres (
    book_id,
    genre_id
  )
  VALUES (?, ?)
`);

const addMood = db.prepare(`
  INSERT OR IGNORE INTO book_moods (
    book_id,
    mood_id
  )
  VALUES (?, ?)
`);


// =========================
// SEED
// =========================

db.transaction(() => {

  for (
    const [
      genre,
      authorList,
      moodList,
      title,
      description
    ]
    of catalog
  ) {

    const authorId =
      getId('authors', authorList[0]);


    // IMPORTANT:
    // Do not rely on INSERT OR IGNORE here because
    // books.title is not UNIQUE in the schema.

    let book = findBook.get(
      title,
      authorId
    );


    if (!book) {

      const result = insertBook.run(
        title,
        authorId,
        description
      );

      book = {
        id: Number(result.lastInsertRowid)
      };
    }


    const bookId = book.id;


    addGenre.run(
      bookId,
      getId('genres', genre)
    );


    moodList.forEach(mood => {

      addMood.run(
        bookId,
        getId('moods', mood)
      );

    });

  }

});


// =========================
// RESULT
// =========================

const count = db.prepare(`
  SELECT COUNT(*) AS count
  FROM books
`).get().count;

console.log(
  `Seed complete. Books: ${count}`
);