const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = ['catalog-phase-seven.json', 'book-notes.json', 'author-notes.json'];
const [catalog, books, authors] = files.map(f => JSON.parse(fs.readFileSync(path.join(root, 'db', f), 'utf8')));
const src = (label, url) => ({ label, url });
const SEPConf = src('Stanford Encyclopedia of Philosophy, “Confucius”', 'https://plato.stanford.edu/entries/confucius/');
const SEPLao = src('Stanford Encyclopedia of Philosophy, “Laozi”', 'https://plato.stanford.edu/entries/laozi/');
const records = {
  'Analects (Confucius)': {
    description: 'A compact collection of conversations, sayings, and scenes around Confucius and his students, the *Analects* moves from questions of learning and self-cultivation to ritual, family conduct, friendship, and political leadership. Its brief exchanges often leave an idea open for the reader to test, and the text itself reflects a tradition assembled and transmitted across generations rather than a book written by Confucius alone.',
    synopsis: 'Across twenty books of short dialogues and observations, Confucius and his students consider how learning, ritual, humane conduct, and ethical leadership shape life in a community.',
    context: 'The title *Lunyu* is commonly rendered *Analects* or “selected sayings.” Traditional accounts describe disciples compiling the text; scholarship treats its formation and the authority of individual passages as complex. The English translation varies substantially by edition.',
    fact: 'The transmitted *Analects* has twenty books, but excavated manuscript finds show that related sayings circulated in several forms before the text became fixed.',
    pending: 'Quotation pending: the catalog does not specify an English translation, and the wording of the *Analects* differs across translators and editions.',
    source: SEPConf
  },
  'Tao Te Ching (Laozi)': {
    description: 'In short, often paradoxical chapters, the *Tao Te Ching* reflects on the Dao (the Way), virtue, naturalness, humility, and the art of governing without force. Its spare images invite more than one reading: the text can sound metaphysical, ethical, political, or spiritual, and its compressed language has made translation and interpretation inseparable from its long afterlife.',
    synopsis: 'This compact classic uses brief, resonant passages to explore the Dao, virtue, naturalness, nonaction, and the limits of forceful rule.',
    context: 'Also known as the *Daodejing*, often translated as “Classic of the Way and Virtue,” the text acquired its canonical title after being recognized as a classic. It is traditionally attributed to Laozi, though scholars debate both the figure’s historicity and the work’s composite formation.',
    fact: 'Two early silk manuscripts of the text were found at Mawangdui in a tomb sealed in 168 BCE; they preserve versions that differ from the received text.',
    pending: 'Quotation pending: no English translation is specified in the catalog, and the famous opening lines vary sharply across translators.',
    source: SEPLao
  }
};
for (const [key, item] of Object.entries(records)) {
  const [title, author] = key.slice(0, -1).split(' (');
  for (const group of catalog.library) {
    if (group.author?.name !== author) continue;
    const book = group.books?.find(b => b.title === title);
    if (!book) continue;
    book.description = item.description;
    Object.assign(book.content, {
      about: item.description,
      historical_context: item.context,
      author_bio: author === 'Confucius'
        ? 'Confucius (Kongzi, traditionally 551–479 BCE) was a teacher and thinker whose ideas about ritual, learning, humane conduct, and political responsibility became central to Chinese intellectual history. The surviving accounts of his life and teachings were shaped by later traditions.'
        : 'Laozi, or “Old Master,” is the traditional figure associated with the *Daodejing*. The historical identity of Laozi and the single-author account are debated; the text is now often understood as a layered collection of sayings that took shape over time.'
    });
    book.themes = author === 'Confucius'
      ? [{theme:'Learning and self-cultivation',description:'How study, reflection, and practice shape character.'},{theme:'Ritual and humane conduct',description:'How learned forms of conduct can cultivate care and social trust.'},{theme:'Ethical leadership',description:'The responsibilities of people who govern and the example they set.'}]
      : [{theme:'The Way and virtue',description:'How the Dao is expressed through virtue and a life attuned to natural patterns.'},{theme:'Nonaction and restraint',description:'The value of acting without needless force or interference.'},{theme:'Power and humility',description:'How softness, simplicity, and modest rule can challenge domination.'}];
  }
  const note = books[key] || (books[key] = {});
  note.synopsis = item.synopsis;
  note.notes = (note.notes || []).filter(n => !['Description context and source','Quotation status','A detail behind the work'].includes(n.label));
  note.notes.push({label:'Description context and source',text:item.context,source:item.source});
  note.notes.push({label:'Quotation status',text:item.pending});
  note.notes.push({label:'A detail behind the work',text:item.fact,source:item.source});
  // The title-only aliases are retained by the catalog's notes format; keep them accurate too.
  books[title] = {synopsis:item.synopsis,notes:note.notes};
}
authors.Confucius = {
  born: 'Traditionally 551 BCE, in the state of Lu (present-day Shandong, China) · died 479 BCE.',
  lifeNote: 'Confucius, known in Chinese as Kongzi or Master Kong, lived during the late Spring and Autumn period. Later biographies describe a career in public service followed by years of teaching; the details of his offices and the scale of his school are not fully consistent across sources. His thought emphasizes learning, ritual practice, humane conduct, and the ethical responsibilities of political leadership. The *Analects* is the most influential text associated with his teaching, but it was transmitted and compiled by later generations, and scholars continue to debate how best to reconstruct the historical Confucius.',
  funFacts: [
    {kind:'a changing textual tradition',text:'Manuscripts excavated at sites including Dingzhou and Haihun provide early parallels to the received *Analects* and show that Confucius sayings circulated in multiple forms.',source:SEPConf},
    {kind:'more than one source for his teaching',text:'The *Analects* is influential, but early ritual texts, Han collections, and excavated manuscripts also preserve dialogues and sayings attributed to Confucius.',source:SEPConf}
  ],
  factSources:[SEPConf],
  influenceNote:'Confucius became a formative figure in Chinese ethical and political thought and influenced educational and social traditions across East Asia. His legacy is not a single uncontested doctrine: the sources attached to his name and the interpretation of the *Analects* have remained subjects of debate.',
  signatureTerm:'ritual, learning, and humane conduct'
};
authors.Laozi = {
  born: 'Traditional dates and birthplace are uncertain; Laozi’s historicity remains debated.',
  lifeNote: 'Laozi (“Old Master”) is the traditional author figure associated with the *Daodejing* or *Tao Te Ching*. The well-known story that he served as an archivist, met Confucius, and wrote the text before leaving China comes from the much later historian Sima Qian; its reliability is disputed. Many scholars understand the work as sayings gathered, arranged, and revised over time, reaching a relatively stable form by around the third century BCE. The text became a foundational classic of Daoist thought and later religious tradition, while its authorship and early history remain open questions.',
  funFacts:[
    {kind:'a title that signals its canonization',text:'The text was first referred to simply as the *Laozi*; after it gained classic status, it became known as the *Daodejing*, usually translated “Classic of the Way and Virtue.”',source:SEPLao},
    {kind:'ancient manuscript witnesses',text:'Mawangdui silk manuscripts, found in a tomb sealed in 168 BCE, preserve early versions of the *Laozi* and help scholars study its changing textual history.',source:SEPLao}
  ],
  factSources:[SEPLao],
  influenceNote:'The *Daodejing* became one of the most influential works in Chinese thought, inspiring philosophical interpretation, religious reverence, commentarial traditions, and a wide global readership. Its compact language and uncertain textual history make translation and interpretation central to how readers encounter it.',
  signatureTerm:'Dao, naturalness, and nonaction'
};
fs.writeFileSync(path.join(root,'db','catalog-phase-seven.json'),JSON.stringify(catalog,null,2)+'\n');
fs.writeFileSync(path.join(root,'db','book-notes.json'),JSON.stringify(books,null,2)+'\n');
fs.writeFileSync(path.join(root,'db','author-notes.json'),JSON.stringify(authors,null,2)+'\n');
console.log('Updated two books and two author profiles.');
