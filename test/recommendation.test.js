const assert = require('node:assert/strict');
const {test} = require('node:test');
process.env.READER_DB_PATH = ':memory:';
const db = require('../db/index.js');
const recommend = require('../db/recommend.js');

db.exec(`
  INSERT INTO users (id,email,password_hash) VALUES (1,'reader-one@example.com','x'),(2,'reader-two@example.com','x');
  INSERT INTO authors (id,name) VALUES (1,'Known Writer'),(2,'New Writer'),(3,'Another Writer');
  INSERT INTO genres (id,name) VALUES (1,'Mystery'),(2,'Fantasy'),(3,'Poetry');
  INSERT INTO moods (id,name) VALUES (1,'Dark'),(2,'Cozy');
  INSERT INTO books (id,title,author_id,description) VALUES
    (1,'Familiar light mystery',1,'A carefully edited mystery.'),
    (2,'Demanding mystery',2,'A demanding mystery.'),
    (3,'Unfamiliar fantasy',3,'An edited fantasy with a distinctive setting.'),
    (4,'Generic effort mystery',2,'A second mystery.'),
    (5,'A poem',3,'An edited poem.');
  INSERT INTO book_genres VALUES (1,1),(2,1),(3,2),(4,1),(5,3);
  INSERT INTO book_moods VALUES (1,2),(2,1),(3,1),(4,2);
  INSERT INTO book_content (book_id,difficulty) VALUES
    (1,'Accessible prose with a clear narrative.'),
    (2,'Challenging: dense allusion and nonlinear scenes.'),
    (3,'Moderate'),
    (4,'Approachable to moderate; translation and historical context can add depth.');
  INSERT INTO user_genre_interest VALUES (1,1,2);
  INSERT INTO user_author_interest VALUES (1,1,1);
  INSERT INTO user_mood_interest VALUES (1,1,1);
`);

test('fixed reader scenarios: profile, present mood, effort, surprise and sparse history', () => {
  const picks = recommend.choices(1).choices;
  assert.equal(picks[0].id, 1, 'clear lighter match can lead when scores are close');
  assert.equal(picks[0].label, 'A comfortable choice');
  assert(picks[0].reasons.some(reason => reason.includes('Mystery')));
  assert.equal(picks.find(choice => choice.role === 'stretch')?.id, 2);
  assert(picks.find(choice => choice.role === 'stretch').reasons.some(reason => reason.includes('dense allusion')));
  assert.equal(picks.find(choice => choice.role === 'surprise')?.id, 3);
  const today = recommend.choices(1, [], {moodId:1,effort:'any'});
  assert(today.choices.every(choice => [2,3].includes(choice.id)));
  assert(today.choices[0].reasons.some(reason => reason.includes('mood you chose today')));
  const light = recommend.choices(1, [], {effort:'lighter'});
  assert.deepEqual(light.choices.map(choice => choice.id), [1]);
  assert(!light.choices.some(choice => choice.id === 4), 'generic effort copy is not evidence');
  const sparse = recommend.choices(2);
  assert.equal(sparse.choices[0].label, 'A starting point');
  assert(sparse.choices[0].reasons[0].includes('do not yet distinguish'));
});

test('skip, dislike and not now have distinct exclusion lifetimes', () => {
  assert(!recommend.choices(1,[1]).choices.some(choice => choice.id === 1));
  assert(recommend.choices(1).choices.some(choice => choice.id === 1), 'skip is only supplied for this request/session');
  db.prepare("INSERT INTO recommendation_deferrals (user_id,book_id,deferred_until) VALUES (1,1,datetime('now','+30 days'))").run();
  assert(!recommend.choices(1).choices.some(choice => choice.id === 1));
  assert(recommend.choices(2).choices.some(choice => choice.id === 1), 'deferral belongs only to its account');
  db.prepare("UPDATE recommendation_deferrals SET deferred_until=datetime('now','-1 day') WHERE user_id=1 AND book_id=1").run();
  assert(recommend.choices(1).choices.some(choice => choice.id === 1), 'expired deferral is eligible again');
  db.prepare("INSERT INTO feedback (user_id,book_id,rating) VALUES (1,1,-1)").run();
  assert(!recommend.choices(1).choices.some(choice => choice.id === 1), 'disliked book remains excluded');
});
