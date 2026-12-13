const db = require("./index.js");
const phaseOneCatalog = require("./catalog-phase-one.json");
const phaseTwoCatalog = require("./catalog-phase-two.json");
const phaseThreeCatalog = require("./catalog-phase-three.json");
const phaseFourCatalog = require("./catalog-phase-four.json");
const phaseFiveCatalog = require("./catalog-phase-five.json");
const phaseSixCatalog = require("./catalog-phase-six.json");
const phaseSevenCatalog = require("./catalog-phase-seven.json");
const phaseEightCatalog = require("./catalog-phase-eight.json");

// =========================
// GEOGRAPHY
// =========================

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

geography.push(...phaseOneCatalog.geography);
geography.push(...phaseTwoCatalog.geography);
geography.push(...phaseThreeCatalog.geography);
geography.push(...phaseFourCatalog.geography);
geography.push(...phaseFiveCatalog.geography);
geography.push(...phaseSixCatalog.geography);
geography.push(...phaseSevenCatalog.geography);
geography.push(...phaseEightCatalog.geography);

// =========================
// CONTROLLED VOCABULARY
// =========================

const moods = [
  "Cozy",
  "Dark",
  "Fast-Paced",
  "Emotional",
  "Mind-Bending",
];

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

  "Literary Fiction",
  "Historical Fiction",
  "Mystery",
  "Crime Fiction",
  "Fantasy",
  "Science Fiction",
  "Horror",
  "Romance",
  "Adventure",
  "Young Adult",

  "Biography",
  "Memoir",
  "History",
  "Philosophy",
  "Essays",
  "Travel Writing",
];

// =========================
// LIBRARY CONTENT
// =========================
//
// All author information and their books
// live together here.
//
// When adding or updating content later,
// this is the main section you will edit.
//
// Structure:
//
// author
//   ├── author information
//   └── books[]
//         ├── basic book information
//         ├── genres[]
//         ├── moods[]
//         ├── content{}
//         └── themes[]
//
// =========================

const library = [
  {
    author: {
      name: "Agatha Christie",
      country: "United Kingdom",
      region: "Europe",
    },

    books: [
      {
        title: "And Then There Were None",

        description:
          "Ten strangers are invited to an isolated island where an unseen killer begins picking them off one by one.",

        genres: ["Mystery"],

        moods: ["Dark", "Fast-Paced"],
      },
    ],
  },

  {
    author: {
      name: "N.K. Jemisin",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "The Fifth Season",

        description:
          "A shattered world faces catastrophic climate upheaval while a mother searches for her missing daughter.",

        genres: ["Fantasy"],

        moods: ["Dark", "Mind-Bending"],
      },
    ],
  },

  {
    author: {
      name: "Andy Weir",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "The Martian",

        description:
          "An astronaut stranded on Mars must survive through science, improvisation, and stubborn optimism.",

        genres: ["Science Fiction"],

        moods: ["Fast-Paced", "Emotional"],
      },
    ],
  },

  {
    author: {
      name: "Jane Austen",

      country: "United Kingdom",

      region: "Europe",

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

    books: [
      {
        title: "Pride and Prejudice",

        description:
          "Wit, misunderstandings, family pressure, and an unexpectedly complicated love story.",

        genres: ["Romance"],

        moods: ["Cozy", "Emotional"],

        content: {
          about:
            "A witty novel about love, family, social expectations, pride, and the misunderstandings that can grow between people.",

          story_behind:
            "Jane Austen wrote the novel during a period of major social and economic change in England. The story draws heavily on the world of marriage, class, family expectations, and the limited choices available to women.",

          historical_context:
            "The novel reflects early nineteenth-century English society, particularly its class structure, marriage customs, inheritance laws, and expectations placed on women.",

          author_bio:
            "Jane Austen was an English novelist known for her sharp observation of society, understated humour, and memorable characters. Her novels often examine relationships, class, money, and social behaviour.",

          atmosphere:
            "Witty, warm, social, and quietly romantic.",

          pacing:
            "Moderate — driven more by conversations, relationships, and social situations than constant action.",

          difficulty:
            "Easy to moderate — the language is older, but the story and characters are approachable.",

          length:
            "Around 280–350 pages, depending on the edition.",
        },

        themes: [
          {
            theme: "Pride and first impressions",

            description:
              "The novel explores how quickly people judge one another and how difficult it can be to see beyond those first impressions.",
          },

          {
            theme: "Marriage and social expectations",

            description:
              "Love is closely tied to money, family, status, and the expectations placed upon women in Austen’s society.",
          },

          {
            theme: "Class and social status",

            description:
              "Characters constantly navigate the boundaries created by wealth, family background, manners, and social position.",
          },
        ],
      },
    ],
  },

  {
    author: {
      name: "Kazuo Ishiguro",
      country: "United Kingdom",
      region: "Europe",
    },

    books: [
      {
        title: "Never Let Me Go",

        description:
          "Three friends grow up at an unusual school and gradually discover the disturbing truth about their lives.",

        genres: ["Literary Fiction"],

        moods: ["Emotional", "Dark"],
      },
    ],
  },

  {
    author: {
      name: "John Steinbeck",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "The Grapes of Wrath",

        description:
          "A family travels west during the Great Depression, searching for dignity and a place to rebuild.",

        genres: ["Literary Fiction"],

        moods: ["Emotional", "Dark"],

        content: {
          atmosphere: "Grieving, indignant, resilient",
          pacing: "A westward journey interrupted by chapters that widen the social view",
          difficulty: "Moderate; dialect and shifts between family story and social panorama",
          length: "Long novel",
        },

        themes: [
          { theme: "Displacement and labor", description: "The Joads’ journey connects the loss of a farm with a market that needs cheap, movable workers." },
          { theme: "Family and solidarity", description: "Care must widen beyond the household when many families face the same pressures." },
          { theme: "Ownership and responsibility", description: "Banks and growers act through systems that make individual accountability difficult to locate." },
        ],
      },
    ],
  },

  {
    author: {
      name: "F. Scott Fitzgerald",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "The Great Gatsby",

        description:
          "A mysterious millionaire throws lavish parties while longing for a past that cannot quite return.",

        genres: ["Literary Fiction"],

        moods: ["Emotional", "Cozy"],

        content: {
          atmosphere: "Glittering, restless, elegiac",
          pacing: "A measured social portrait that tightens into a rapid final movement",
          difficulty: "Approachable to moderate; irony and the narrator’s judgments reward attention",
          length: "Short novel",
        },

        themes: [
          { theme: "Wealth and belonging", description: "Gatsby can buy a mansion and a crowd without securing the status he wants." },
          { theme: "Memory and desire", description: "An imagined recovery of the past directs Gatsby’s plans for the present." },
          { theme: "Narration and judgment", description: "Nick’s claim to reserve judgment sits uneasily beside the portraits he gives his readers." },
        ],
      },
    ],
  },

  {
    author: {
      name: "J.R.R. Tolkien",
      country: "United Kingdom",
      region: "Europe",
    },

    books: [
      {
        title: "The Hobbit",

        description:
          "A reluctant hobbit leaves home for an adventure involving dwarves, dragons, riddles, and treasure.",

        genres: ["Fantasy"],

        moods: ["Cozy", "Fast-Paced"],
      },
    ],
  },

  {
    author: {
      name: "Frank Herbert",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "Dune",

        description:
          "A young heir is drawn into politics, prophecy, ecology, and rebellion on a desert planet.",

        genres: ["Science Fiction"],

        moods: ["Dark", "Mind-Bending"],
      },
    ],
  },

  {
    author: {
      name: "Arthur Conan Doyle",
      country: "United Kingdom",
      region: "Europe",
    },

    books: [
      {
        title: "The Hound of the Baskervilles",

        description:
          "Sherlock Holmes investigates a terrifying legend surrounding a family estate on the English moors.",

        genres: ["Mystery"],

        moods: ["Fast-Paced", "Mind-Bending"],
      },
    ],
  },

  {
    author: {
      name: "Leo Tolstoy",
      country: "Russia",
      region: "Europe",
    },

    books: [
      {
        title: "Anna Karenina",

        description:
          "Love, society, family, and personal freedom collide in a sweeping Russian classic.",

        genres: ["Literary Fiction"],

        moods: ["Emotional", "Dark"],
      },
    ],
  },

  {
    author: {
      name: "Ursula K. Le Guin",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "A Wizard of Earthsea",

        description:
          "A gifted young wizard learns that mastering power also means confronting his own shadow.",

        genres: ["Fantasy"],

        moods: ["Cozy", "Mind-Bending"],
      },
    ],
  },

  {
    author: {
      name: "Philip K. Dick",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "Do Androids Dream of Electric Sheep?",

        description:
          "A bounty hunter questions identity and empathy in a future where artificial beings resemble humans.",

        genres: ["Science Fiction"],

        moods: ["Dark", "Mind-Bending"],
      },
    ],
  },

  {
    author: {
      name: "Raymond Chandler",
      country: "United States",
      region: "North America",
    },

    books: [
      {
        title: "The Big Sleep",

        description:
          "Private detective Philip Marlowe gets tangled in a dangerous web of blackmail, secrets, and murder.",

        genres: ["Mystery"],

        moods: ["Dark", "Fast-Paced"],
      },
    ],
  },

  {
    author: {
      name: "Emily Brontë",
      country: "United Kingdom",
      region: "Europe",
    },

    books: [
      {
        title: "Wuthering Heights",

        description:
          "A consuming relationship unfolds across generations on the Yorkshire moors.",

        genres: ["Romance"],

        moods: ["Dark", "Emotional"],
      },
    ],
  },

  

  {
    author: {
      name: "Albert Camus",
      country: "France",
      region: "Europe",
    },

    books: [
      {
        title: "The Stranger",

        description:
          "An emotionally detached man confronts an absurd world and the consequences of his actions.",

        genres: ["Literary Fiction"],

        moods: ["Dark", "Mind-Bending"],
      },
    ],
  },

  {
    author: {
      name: "Aldous Huxley",
      country: "United Kingdom",
      region: "Europe",
    },

    books: [
      {
        title: "Brave New World",

        description:
          "A highly controlled future society forces questions about freedom, pleasure, and what makes a human life meaningful.",

        genres: ["Science Fiction"],

        moods: ["Mind-Bending", "Dark"],
      },
    ],
  },

  {
    author: {
      name: "Daphne du Maurier",
      country: "United Kingdom",
      region: "Europe",
    },

    books: [
      {
        title: "Rebecca",

        description:
          "A young woman enters a grand estate haunted by the memory of her husband’s first wife.",

        genres: ["Mystery"],

        moods: ["Dark", "Emotional"],
      },
    ],
  },
];

library.push(...phaseOneCatalog.library);
library.push(...phaseTwoCatalog.library);
library.push(...phaseThreeCatalog.library);
library.push(...phaseFourCatalog.library);
library.push(...phaseFiveCatalog.library);
library.push(...phaseSixCatalog.library);
library.push(...phaseSevenCatalog.library);
library.push(...phaseEightCatalog.library);

// =========================
// BASIC INSERTS
// =========================

const insertGenre = db.prepare(`
  INSERT OR IGNORE INTO genres (
    name,
    parent_id
  )
  VALUES (?, ?)
`);

const insertMood = db.prepare(`
  INSERT OR IGNORE INTO moods (
    name
  )
  VALUES (?)
`);

const insertAuthor = db.prepare(`
  INSERT OR IGNORE INTO authors (
    name
  )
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

// =========================
// HELPERS
// =========================

function getId(table, name) {
  const row = db
    .prepare(`
      SELECT id
      FROM ${table}
      WHERE name = ?
    `)
    .get(name);

  if (!row) {
    throw new Error(
      `Could not find ${name} in ${table}.`
    );
  }

  return row.id;
}

// =========================
// BOOK STATEMENTS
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

const updateBookDescription = db.prepare(`
  UPDATE books
  SET description = ?
  WHERE id = ?
`);

const upsertBookContent = db.prepare(`
  INSERT INTO book_content (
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

  ON CONFLICT(book_id) DO UPDATE SET
    about = excluded.about,
    story_behind = excluded.story_behind,
    historical_context = excluded.historical_context,
    author_bio = excluded.author_bio,
    atmosphere = excluded.atmosphere,
    pacing = excluded.pacing,
    difficulty = excluded.difficulty,
    length = excluded.length
`);

const deleteBookThemes = db.prepare(`
  DELETE FROM book_themes
  WHERE book_id = ?
`);

const insertBookTheme = db.prepare(`
  INSERT INTO book_themes (
    book_id,
    theme,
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

  // =========================
  // GENRES
  // =========================

  genres.forEach((genre) => {

    if (!genreParents[genre]) {

      insertGenre.run(
        genre,
        null
      );

    }

  });

  genres.forEach((genre) => {

    const parentName =
      genreParents[genre];

    if (!parentName) {
      return;
    }

    const parentId =
      getId(
        "genres",
        parentName
      );

    insertGenre.run(
      genre,
      parentId
    );

  });

  for (
    const [genreName, parentName]
    of Object.entries(genreParents)
  ) {

    const parentId =
      getId(
        "genres",
        parentName
      );

    db.prepare(`
      UPDATE genres
      SET parent_id = ?
      WHERE name = ?
    `).run(
      parentId,
      genreName
    );

  }

  // =========================
  // MOODS
  // =========================

  moods.forEach((mood) => {

    insertMood.run(mood);

  });

  // =========================
  // GEOGRAPHY
  // =========================

  for (
    const region
    of geography
  ) {

    insertRegion.run(
      region.name,
      region.description
    );

    db.prepare(`
      UPDATE regions
      SET description = ?
      WHERE name = ?
    `).run(
      region.description,
      region.name
    );

    const regionId =
      getId(
        "regions",
        region.name
      );

    for (
      const country
      of region.countries
    ) {

      insertCountry.run(
        country.name,
        regionId
      );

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

  // =========================
  // AUTHORS + BOOKS
  // =========================

  for (
    const entry
    of library
  ) {

    const author =
      entry.author;

    insertAuthor.run(
      author.name
    );

    const authorId =
      getId(
        "authors",
        author.name
      );

    const countryId =
      getId(
        "countries",
        author.country
      );

    db.prepare(`
      UPDATE authors
      SET
        country_id = ?,
        biography = ?,
        literary_period = ?,
        literary_style = ?,
        influences = ?,
        major_themes = ?,
        historical_context = ?,
        why_they_matter = ?,
        where_to_start = ?
      WHERE id = ?
    `).run(

      countryId,

      author.biography || null,

      author.literary_period || null,

      author.literary_style || null,

      author.influences || null,

      author.major_themes || null,

      author.historical_context || null,

      author.why_they_matter || null,

      author.where_to_start || null,

      authorId

    );

    // =========================
    // BOOKS
    // =========================

    for (
      const bookData
      of entry.books
    ) {

      let book =
        findBook.get(
          bookData.title,
          authorId
        );

      if (!book) {

        const result =
          insertBook.run(
            bookData.title,
            authorId,
            bookData.description
          );

        book = {
          id:
            Number(
              result.lastInsertRowid
            ),
        };

      } else {

        updateBookDescription.run(
          bookData.description,
          book.id
        );

      }

      const bookId =
        book.id;

      // =========================
      // GENRES
      // =========================

      for (
        const genre
        of bookData.genres
      ) {

        addGenre.run(
          bookId,
          getId(
            "genres",
            genre
          )
        );

      }

      // =========================
      // MOODS
      // =========================

      for (
        const mood
        of bookData.moods
      ) {

        addMood.run(
          bookId,
          getId(
            "moods",
            mood
          )
        );

      }

      // =========================
      // BOOK CONTENT
      // =========================

      if (bookData.content) {

        const content =
          bookData.content;

        upsertBookContent.run(

          bookId,

          content.about || null,

          content.story_behind || null,

          content.historical_context || null,

          content.author_bio || null,

          content.atmosphere || null,

          content.pacing || null,

          content.difficulty || null,

          content.length || null

        );

      }

      // =========================
      // BOOK THEMES
      // =========================

      if (bookData.themes) {

        deleteBookThemes.run(
          bookId
        );

        for (
          const theme
          of bookData.themes
        ) {

          insertBookTheme.run(

            bookId,

            theme.theme,

            theme.description

          );

        }

      }

    }

  }

});

// =========================
// RESULT
// =========================

const count =
  db
    .prepare(`
      SELECT COUNT(*) AS count
      FROM books
    `)
    .get()
    .count;

console.log(
  `Seed complete. Books: ${count}`
);
