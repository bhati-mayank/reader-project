const db = require("./index.js");

const userId = 1;

console.log("Genre interests:");
console.log(
  db
    .prepare(
      `
  SELECT g.name, ugi.score
  FROM user_genre_interest ugi
  JOIN genres g ON g.id = ugi.genre_id
  WHERE ugi.user_id = ?
`,
    )
    .all(userId),
);

console.log("Mood interests:");
console.log(
  db
    .prepare(
      `
  SELECT m.name, umi.score
  FROM user_mood_interest umi
  JOIN moods m ON m.id = umi.mood_id
  WHERE umi.user_id = ?
`,
    )
    .all(userId),
);

console.log("Author interests:");
console.log(
  db
    .prepare(
      `
  SELECT a.name, uai.score
  FROM user_author_interest uai
  JOIN authors a ON a.id = uai.author_id
  WHERE uai.user_id = ?
`,
    )
    .all(userId),
);
