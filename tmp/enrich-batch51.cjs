const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'db/catalog-phase-seven.json');
const bookPath = path.join(root, 'db/book-notes.json');
const authorPath = path.join(root, 'db/author-notes.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const books = JSON.parse(fs.readFileSync(bookPath, 'utf8'));
const authors = JSON.parse(fs.readFileSync(authorPath, 'utf8'));
const source = (label, url) => ({ label, url });
const key = 'Five Spice Street (Can Xue)';
const description = 'On Five Spice Street, residents cannot agree on who Madam X is or what she has done. Each neighbor supplies a different version of her age, character, and influence, and the gossip begins to reveal as much about the speakers as about its subject. Can Xue turns this chorus of speculation into an unstable, often comic inquiry into how a community invents identity and polices desire; the novel’s open-ended form keeps no single rumor in control for long.';
let updated = 0;
for (const group of catalog.library || []) for (const book of group.books || []) {
  if (`${book.title} (${group.author?.name})` !== key) continue;
  book.description = description;
  const record = books[key] || (books[key] = {});
  record.synopsis = description;
  record.notes = (record.notes || []).filter(n => !['Description context and source', 'Quotation status', 'A detail behind the work'].includes(n.label));
  record.notes.unshift({
    label: 'Description context and source',
    text: 'First published in Chinese under the title *Wu Xiang Jie*, the novel was translated into English by Karen Gernant and Chen Zeping for Yale University Press. The street’s incompatible accounts of Madam X create a shifting portrait of the speakers and their community; the English edition presents this as both political parable and surreal fantasia.',
    source: source('JSTOR Books, Five Spice Street; Can Xue English-language bibliography, MIT Contemporary Chinese Writers', 'https://www.jstor.org/stable/j.ctt1np918')
  });
  record.notes.push({ label: 'A detail behind the work', text: 'The English edition was Can Xue’s first full-length novel to appear in translation.', source: source('Yale University Press, Five Spice Street', 'https://yalebooks.co.uk/book/9780300142488/five-spice-street/') });
  if (!record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: 'Quotation pending: the novel is translated by Karen Gernant and Chen Zeping; confirm the catalog’s edition and page before quoting.' });
  updated++;
}
if (updated !== 1) throw new Error(`Updated ${updated}/1 book`);
authors['Can Xue'] = {
  born: 'Born Deng Xiaohua in Changsha, Hunan Province, China, in 1953.',
  lifeNote: 'Can Xue is the pen name of Deng Xiaohua. Her parents worked at a newspaper; after her father was condemned as an “Ultra-Rightist” in 1957, both parents were sent to labor, and the family’s political persecution limited her access to formal education. Largely self-taught, she read widely and began publishing fiction in the 1980s. Her radically experimental stories and novels often place unreliable voices, bodily unease, and everyday life inside worlds that refuse a single stable explanation. She has described her writing as “soul literature” or “life literature.” *Five Spice Street* is an early example of her method: a community’s shifting talk about one woman becomes a way to question how identity is made.',
  funFacts: [
    { kind: 'A pen name with two meanings', text: 'Can Xue’s name can suggest dirty or leftover snow that refuses to melt, as well as pure snow high on a mountain.', source: source('MIT Contemporary Chinese Writers, Can Xue biography; Words Without Borders, Can Xue', 'https://web.mit.edu/ccw/can-xue/biography.shtml') },
    { kind: 'A largely self-taught writer', text: 'Political persecution interrupted her schooling; she later built her literary education through independent reading, including Chinese, Russian, and Western literature.', source: source('MIT Contemporary Chinese Writers, Can Xue biography', 'https://web.mit.edu/ccw/can-xue/biography.shtml') },
    { kind: 'A celebrated experimental career', text: 'Her novel *The Last Lover* won the 2015 Best Translated Book Award, and *Love in the New Millennium* was longlisted for the 2019 International Booker Prize.', source: source('The Booker Prizes, Can Xue; CUHK in Focus, Let the soul speak', 'https://thebookerprizes.com/the-booker-library/authors/can-xue') }
  ],
  factSources: [source('MIT Contemporary Chinese Writers, Can Xue biography and bibliography', 'https://web.mit.edu/ccw/can-xue/biography.shtml'), source('The Booker Prizes, Can Xue', 'https://thebookerprizes.com/the-booker-library/authors/can-xue'), source('The Chinese University of Hong Kong, Let the soul speak', 'https://www.focus.cuhk.edu.hk/en/20241218/let-the-soul-speak/055-congregation-en/')],
  influenceNote: 'Can Xue is one of the most widely discussed experimental writers in contemporary Chinese literature. Her fiction resists stable plot and narrator, making readers confront how perception, desire, and shared narratives construct a world. Translations and international prizes have brought her work into global conversations about avant-garde fiction, while its forms remain distinct from any single national or Western literary label.',
  signatureTerm: { term: 'Experimental narration', summary: 'A form that unsettles stable point of view, linear plot, and the reader’s expectation of a single authoritative account.', text: 'In *Five Spice Street*, neighbors keep revising Madam X through rumor; the reader encounters the community’s storytelling rather than a final explanatory voice.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} book and 1 author profile.`);
