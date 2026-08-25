const db = require("./index.js");

const catalog = [
  {
    genre: "Mystery",
    author: {
      name: "Agatha Christie",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Dark", "Fast-Paced"],
    title: "And Then There Were None",
    description:
      "Ten strangers are invited to an isolated island where an unseen killer begins picking them off one by one.",
  },

  {
    genre: "Fantasy",
    author: {
      name: "N.K. Jemisin",
      country: "United States",
      region: "North America",
    },
    moods: ["Dark", "Mind-Bending"],
    title: "The Fifth Season",
    description:
      "A shattered world faces catastrophic climate upheaval while a mother searches for her missing daughter.",
  },

  {
    genre: "Science Fiction",
    author: {
      name: "Andy Weir",
      country: "United States",
      region: "North America",
    },
    moods: ["Fast-Paced", "Emotional"],
    title: "The Martian",
    description:
      "An astronaut stranded on Mars must survive through science, improvisation, and stubborn optimism.",
  },

  {
    genre: "Romance",
    author: {
      name: "Jane Austen",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Cozy", "Emotional"],
    title: "Pride and Prejudice",
    description:
      "Wit, misunderstandings, family pressure, and an unexpectedly complicated love story.",
  },

  {
    genre: "Literary Fiction",
    author: {
      name: "Kazuo Ishiguro",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Emotional", "Dark"],
    title: "Never Let Me Go",
    description:
      "Three friends grow up at an unusual school and gradually discover the disturbing truth about their lives.",
  },

  {
    genre: "Literary Fiction",
    author: {
      name: "John Steinbeck",
      country: "United States",
      region: "North America",
    },
    moods: ["Emotional", "Dark"],
    title: "The Grapes of Wrath",
    description:
      "A family travels west during the Great Depression, searching for dignity and a place to rebuild.",
  },

  {
    genre: "Literary Fiction",
    author: {
      name: "F. Scott Fitzgerald",
      country: "United States",
      region: "North America",
    },
    moods: ["Emotional", "Cozy"],
    title: "The Great Gatsby",
    description:
      "A mysterious millionaire throws lavish parties while longing for a past that cannot quite return.",
  },

  {
    genre: "Fantasy",
    author: {
      name: "J.R.R. Tolkien",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Cozy", "Fast-Paced"],
    title: "The Hobbit",
    description:
      "A reluctant hobbit leaves home for an adventure involving dwarves, dragons, riddles, and treasure.",
  },

  {
    genre: "Science Fiction",
    author: {
      name: "Frank Herbert",
      country: "United States",
      region: "North America",
    },
    moods: ["Dark", "Mind-Bending"],
    title: "Dune",
    description:
      "A young heir is drawn into politics, prophecy, ecology, and rebellion on a desert planet.",
  },

  {
    genre: "Mystery",
    author: {
      name: "Arthur Conan Doyle",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Fast-Paced", "Mind-Bending"],
    title: "The Hound of the Baskervilles",
    description:
      "Sherlock Holmes investigates a terrifying legend surrounding a family estate on the English moors.",
  },

  {
    genre: "Literary Fiction",
    author: {
      name: "Leo Tolstoy",
      country: "Russia",
      region: "Europe",
    },
    moods: ["Emotional", "Dark"],
    title: "Anna Karenina",
    description:
      "Love, society, family, and personal freedom collide in a sweeping Russian classic.",
  },

  {
    genre: "Fantasy",
    author: {
      name: "Ursula K. Le Guin",
      country: "United States",
      region: "North America",
    },
    moods: ["Cozy", "Mind-Bending"],
    title: "A Wizard of Earthsea",
    description:
      "A gifted young wizard learns that mastering power also means confronting his own shadow.",
  },

  {
    genre: "Science Fiction",
    author: {
      name: "Philip K. Dick",
      country: "United States",
      region: "North America",
    },
    moods: ["Dark", "Mind-Bending"],
    title: "Do Androids Dream of Electric Sheep?",
    description:
      "A bounty hunter questions identity and empathy in a future where artificial beings resemble humans.",
  },

  {
    genre: "Mystery",
    author: {
      name: "Raymond Chandler",
      country: "United States",
      region: "North America",
    },
    moods: ["Dark", "Fast-Paced"],
    title: "The Big Sleep",
    description:
      "Private detective Philip Marlowe gets tangled in a dangerous web of blackmail, secrets, and murder.",
  },

  {
    genre: "Romance",
    author: {
      name: "Emily Brontë",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Dark", "Emotional"],
    title: "Wuthering Heights",
    description:
      "A consuming relationship unfolds across generations on the Yorkshire moors.",
  },

  {
    genre: "Literary Fiction",
    author: {
      name: "Albert Camus",
      country: "France",
      region: "Europe",
    },
    moods: ["Dark", "Mind-Bending"],
    title: "The Stranger",
    description:
      "An emotionally detached man confronts an absurd world and the consequences of his actions.",
  },

  {
    genre: "Science Fiction",
    author: {
      name: "Aldous Huxley",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Mind-Bending", "Dark"],
    title: "Brave New World",
    description:
      "A highly controlled future society forces questions about freedom, pleasure, and what makes a human life meaningful.",
  },

  {
    genre: "Mystery",
    author: {
      name: "Daphne du Maurier",
      country: "United Kingdom",
      region: "Europe",
    },
    moods: ["Dark", "Emotional"],
    title: "Rebecca",
    description:
      "A young woman enters a grand estate haunted by the memory of her husband’s first wife.",
  },
];

const moods = ["Cozy", "Dark", "Fast-Paced", "Emotional", "Mind-Bending"];

const genreParents = {
  "Literary Fiction": "Fiction",
  "Historical Fiction": "Fiction",
  Mystery: "Fiction",
  "Crime Fiction": "Fiction",
  Fantasy: "Fiction",
  "Science Fiction": "Fiction",
  Horror: "Fiction",
  Romance: "Fiction",
  Adventure: "Fiction",
  "Young Adult": "Fiction",

  Biography: "Nonfiction",
  Memoir: "Nonfiction",
  History: "Nonfiction",
  Philosophy: "Nonfiction",
  Essays: "Nonfiction",
  "Travel Writing": "Nonfiction",
};

const genres = [
  "Fiction",
  "Nonfiction",
  "Poetry",
  "Drama",

  ...new Set([
    ...catalog.map((book) => book.genre),
    ...Object.keys(genreParents),
  ]),
];

const authors = [...new Set(catalog.map((book) => book.author.name))];

const authorProfiles = {
  "Jane Austen": {
    biography:
      "Jane Austen was an English novelist known for her sharp observation of society, understated humour, and memorable characters.",

    literary_period: "Early 19th century",

    literary_style:
      "Social observation, irony, wit, and understated character-driven storytelling.",

    influences:
      "English social life, family relationships, class, marriage, and the conventions of her time.",

    major_themes:
      "Marriage, class, money, family, social expectations, reputation, and personal judgement.",

    historical_context:
      "Austen wrote during a period when class, inheritance, marriage, and social position strongly influenced people’s lives, particularly those of women.",

    why_they_matter:
      "Austen remains influential for combining sharp social criticism with humour, memorable characters, and remarkably controlled storytelling.",

    where_to_start:
      "Pride and Prejudice is an accessible starting point, followed by Emma or Sense and Sensibility.",
  },
};

const geography = [
  {
    name: "Europe",
    description:
      "A diverse literary region shaped by centuries of poetry, fiction, drama, philosophy, and intellectual movements.",
    countries: [
      {
        name: "United Kingdom",
        description:
          "A major literary tradition shaped by English-language fiction, poetry, drama, and centuries of social and political change.",
      },
      {
        name: "France",
        description:
          "A rich literary tradition known for influential fiction, philosophy, poetry, essays, and movements such as realism and existentialism.",
      },
      {
        name: "Russia",
        description:
          "A powerful literary tradition known for psychologically complex novels, philosophical questions, and explorations of society and morality.",
      },
    ],
  },

  {
    name: "North America",
    description:
      "A broad literary region shaped by diverse cultures, histories, identities, and modern literary movements.",
    countries: [
      {
        name: "United States",
        description:
          "A diverse literary tradition shaped by regional voices, social change, experimentation, and a wide range of cultural experiences.",
      },
    ],
  },
];

const regions = geography.map(
  region => region.name
);

const countries = new Map();

for (const region of geography) {
  for (const country of region.countries) {
    countries.set(
      country.name,
      region.name
    );
  }
}
// =========================
// INSERT BASIC DATA
// =========================

const insertGenre = db.prepare(`
  INSERT OR IGNORE INTO genres (
    name,
    parent_id
  )
  VALUES (?, ?)
`);

const insertMood = db.prepare(`
  INSERT OR IGNORE INTO moods (name)
  VALUES (?)
`);

const insertAuthor = db.prepare(`
  INSERT OR IGNORE INTO authors (name)
  VALUES (?)
`);

const insertRegion = db.prepare(`
  INSERT OR IGNORE INTO regions (
    name,
    description
  )
  VALUES (?, ?)
`);

const insertCountry = db.prepare(`
  INSERT OR IGNORE INTO countries (
    name,
    region_id
  )
  VALUES (?, ?)
`);

genres.forEach((genre) => {
  if (!genreParents[genre]) {
    insertGenre.run(genre, null);
  }
});

genres.forEach((genre) => {
  const parentName = genreParents[genre];

  if (!parentName) {
    return;
  }

  const parentId = getId("genres", parentName);

  insertGenre.run(genre, parentId);
});

for (const [genreName, parentName] of Object.entries(genreParents)) {
  const parentId = getId("genres", parentName);

  db.prepare(
    `
    UPDATE genres
    SET parent_id = ?
    WHERE name = ?
  `,
  ).run(parentId, genreName);
}

moods.forEach((mood) => {
  insertMood.run(mood);
});

for (const region of geography) {
  insertRegion.run(
    region.name,
    region.description
  );
}

for (const region of geography) {
  const regionId =
    getId("regions", region.name);

  for (const country of region.countries) {
    insertCountry.run(
      country.name,
      regionId
    );
  }
}

for (const region of geography) {
  db.prepare(`
    UPDATE regions
    SET description = ?
    WHERE name = ?
  `).run(
    region.description,
    region.name
  );

  for (const country of region.countries) {
    db.prepare(`
      UPDATE countries
      SET description = ?
      WHERE name = ?
    `).run(
      country.description,
      country.name
    );
  }
}


authors.forEach((author) => {
  insertAuthor.run(author);
});

// =========================
// HELPERS
// =========================

function getId(table, name) {
  const row = db
    .prepare(
      `
    SELECT id
    FROM ${table}
    WHERE name = ?
  `,
    )
    .get(name);

  if (!row) {
    throw new Error(`Could not find ${name} in ${table}.`);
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

const insertBookContent = db.prepare(`
  INSERT OR IGNORE INTO book_content (
    book_id,
    about,
    story_behind,
    historical_context,
    author_bio,
    atmosphere,
    pacing,
    difficulty,
    length
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const insertBookTheme = db.prepare(`
  INSERT INTO book_themes (
    book_id,
    theme,
    description
  )
  SELECT ?, ?, ?
  WHERE NOT EXISTS (
    SELECT 1
    FROM book_themes
    WHERE book_id = ?
    AND theme = ?
  )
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
  for (const bookData of catalog) {
    const { genre, author, moods: moodList, title, description } = bookData;

    const authorId = getId("authors", author.name);

    const countryId = getId("countries", author.country);

    const profile = authorProfiles[author.name];

    if (profile) {
      db.prepare(
        `
        UPDATE authors

        SET
          biography = ?,
          literary_period = ?,
          literary_style = ?,
          influences = ?,
          major_themes = ?,
          historical_context = ?,
          why_they_matter = ?,
          where_to_start = ?

        WHERE id = ?
      `,
      ).run(
        profile.biography,
        profile.literary_period,
        profile.literary_style,
        profile.influences,
        profile.major_themes,
        profile.historical_context,
        profile.why_they_matter,
        profile.where_to_start,

        authorId,
      );
    }

    // IMPORTANT:
    // Do not rely on INSERT OR IGNORE here because
    // books.title is not UNIQUE in the schema.

    let book = findBook.get(title, authorId);

    if (!book) {
      const result = insertBook.run(title, authorId, description);

      book = {
        id: Number(result.lastInsertRowid),
      };
    }

    const bookId = book.id;

    db.prepare(
      `
      UPDATE authors
      SET country_id = ?
      WHERE id = ?
    `,
    ).run(countryId, authorId);

    addGenre.run(bookId, getId("genres", genre));

    moodList.forEach((mood) => {
      addMood.run(bookId, getId("moods", mood));
    });

    if (title === "Pride and Prejudice") {
      insertBookContent.run(
        bookId,

        "A witty novel about love, family, social expectations, pride, and the misunderstandings that can grow between people.",

        "Jane Austen wrote the novel during a period of major social and economic change in England. The story draws heavily on the world of marriage, class, family expectations, and the limited choices available to women.",

        "The novel reflects early nineteenth-century English society, particularly its class structure, marriage customs, inheritance laws, and expectations placed on women.",

        "Jane Austen was an English novelist known for her sharp observation of society, understated humour, and memorable characters. Her novels often examine relationships, class, money, and social behaviour.",

        "Witty, warm, social, and quietly romantic.",

        "Moderate — driven more by conversations, relationships, and social situations than constant action.",

        "Easy to moderate — the language is older, but the story and characters are approachable.",

        "Around 280–350 pages, depending on the edition.",
      );

      insertBookTheme.run(
        bookId,
        "Pride and first impressions",
        "The novel explores how quickly people judge one another and how difficult it can be to see beyond those first impressions.",
        bookId,
        "Pride and first impressions",
      );

      insertBookTheme.run(
        bookId,
        "Marriage and social expectations",
        "Love is closely tied to money, family, status, and the expectations placed upon women in Austen’s society.",
        bookId,
        "Marriage and social expectations",
      );

      insertBookTheme.run(
        bookId,
        "Class and social status",
        "Characters constantly navigate the boundaries created by wealth, family background, manners, and social position.",
        bookId,
        "Class and social status",
      );
    }
  }
});

// =========================
// RESULT
// =========================

const count = db
  .prepare(
    `
  SELECT COUNT(*) AS count
  FROM books
`,
  )
  .get().count;

console.log(`Seed complete. Books: ${count}`);
