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
const entries = {
  'Zindaginama (Krishna Sobti)': {
    description: 'In early twentieth-century Punjab, life in the village of Shahpur unfolds through its farmers, landlords, elders, and families, whose conversations and routines carry the pulse of a changing region. Rather than follow one conventional hero, Sobti builds a many-voiced panorama of work, belief, land, community, and memory. The novel’s lively Hindi draws on regional speech, making the village’s language part of its world.',
    context: 'The Hindi title combines *zindagi* (life) with *nama* (chronicle or account), suggesting a record of life. The original is set in a Punjabi village before Partition; the 2016 English translation is by Neer Kanwal Mani and Moyna Mazumdar.',
    src: source('Rajkamal Prakashan, Zindaginama; Katha, English edition catalog', 'https://www.rajkamalprakashan.com/products/zindaginama'),
    fact: 'Sobti began an early draft when she was in her twenties, then withdrew it after finding that a publisher had altered her wording; the revised novel appeared decades later.',
    factSrc: source('The Indian Express, Krishna Sobti on her childhood and Zindaginama', 'https://indianexpress.com/article/lifestyle/books/such-a-long-journey-4709082/'),
    pending: 'Quotation pending: for the English edition, confirm the wording and page in Neer Kanwal Mani and Moyna Mazumdar’s translation; the catalog may instead represent the Hindi original.'
  },
  'Gunahon Ka Devta (Dharamvir Bharati)': {
    description: 'In 1940s Allahabad, university student Chander grows close to Sudha, the daughter of the professor who has become his mentor. Their affection is shaped by the social codes and family expectations of the time, forcing both to ask what love, duty, and self-denial demand of them. Bharati’s novel follows the emotional consequences of trying to reconcile private feeling with an ideal of doing what is “right.”',
    context: 'The Hindi title is often rendered “The God of Sins.” Poonam Saxena’s English translation is titled *Chander & Sudha*; the catalog title does not identify a translation, so translated quotations need an edition check.',
    src: source('Hindustan Times, Poonam Saxena on translating Gunahon Ka Devta', 'https://www.hindustantimes.com/brunch/how-to-translate-a-favourite-novel-poonam-saxena/story-ayONOJHFv5oQT3wyacEXiJ.html'),
    fact: 'Bharati was in his early twenties when he wrote the novel. Its conflicts between love, social obligation, and idealism later became familiar to several generations of Hindi readers.',
    factSrc: source('Routledge Encyclopedia of Modernism, Dharamvir Bharati', 'https://www.rem.routledge.com/articles/bharati-dharamvir-1926-1997'),
    pending: 'Quotation pending: verify the Hindi wording in the intended edition or the English passage in Poonam Saxena’s translation, *Chander & Sudha*.'
  }
};
let updated = 0;
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`;
  const item = entries[key];
  if (!item) continue;
  book.description = item.description;
  const record = books[key] || (books[key] = {});
  record.synopsis = item.description;
  record.notes = (record.notes || []).filter(n => !['Description context and source', 'Quotation status', 'A detail behind the work'].includes(n.label));
  record.notes.unshift({ label: 'Description context and source', text: item.context, source: item.src });
  record.notes.push({ label: 'A detail behind the work', text: item.fact, source: item.factSrc });
  if (item.quote && !record.quote?.source?.url) record.quote = item.quote;
  if (item.pending && !record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: item.pending });
  updated++;
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);

authors['Krishna Sobti'] = {
  born: '18 February 1925, Gujarat, Punjab, British India (now in Pakistan) · died 25 January 2019, New Delhi, India.',
  lifeNote: 'Krishna Sobti grew up moving among Gujarat, Shimla, Delhi, and Lahore, experiences that gave her Hindi fiction a distinctive mix of regional speech and cultural memory. She began as a poet before turning to fiction and became known for formally adventurous prose and vivid women characters. Partition shaped her sense of place and history. Her novel *Zindaginama* won the Sahitya Akademi Award in 1980; she later received the Akademi Fellowship. She also wrote literary portraits under the name Hashmat and defended her work in a long copyright dispute over the title *Zindaginama*.',
  funFacts: [
    { kind: 'a village in many voices', text: '*Zindaginama* does not center a single hero or villain; its publisher presents it as a broad gathering of village people whose lives are bound to land, labor, and history.', source: source('Rajkamal Prakashan, Zindaginama', 'https://www.rajkamalprakashan.com/products/zindaginama') },
    { kind: 'writer and public intellectual', text: 'Sobti wrote portraits of fellow writers under the male pen name Hashmat and remained active in public debates about literature and politics late in life.', source: source('The Indian Express, Krishna Sobti interview', 'https://indianexpress.com/article/lifestyle/books/such-a-long-journey-4709082/') }
  ],
  factSources: [source('The Indian Express, Krishna Sobti interview', 'https://indianexpress.com/article/lifestyle/books/such-a-long-journey-4709082/'), source('University of California, Berkeley South Asia Center, Krishna Sobti profile', 'https://southasia.berkeley.edu/sites/default/files/khabar-fall_2013_0.pdf')],
  influenceNote: 'Sobti renewed Hindi fiction through bold language, structural experimentation, and women characters who speak with force and complexity. Her work carries the texture of Punjab and Partition into modern Hindi literature and resists easy divisions between regional speech, literary form, and public life.',
  signatureTerm: 'Modern Hindi fiction and regional language'
};
authors['Dharamvir Bharati'] = {
  born: '25 December 1926, Allahabad, British India · died 4 September 1997, Mumbai, India.',
  lifeNote: 'Dharamvir Bharati studied Hindi literature at Allahabad University, earning a doctorate on medieval Siddha literature, and taught there before moving to Bombay in 1960. As editor of the Hindi weekly *Dharmayug* for nearly three decades, he shaped a major forum for Hindi readers while continuing to write novels, poetry, criticism, and plays. His work ranges from the intimate social worlds of *Gunahon Ka Devta* and *Suraj Ka Satwan Ghoda* to the mythic, postwar drama of *Andha Yug*.',
  funFacts: [
    { kind: 'writer and editor', text: 'Bharati edited *Dharmayug* from 1960 to 1987, while remaining a major literary figure in modern Hindi.', source: source('Routledge Encyclopedia of Modernism, Dharamvir Bharati', 'https://www.rem.routledge.com/articles/bharati-dharamvir-1926-1997') },
    { kind: 'crossing genres', text: 'His better-known works include two novels about urban social life and *Andha Yug*, a play that reworks episodes from the *Mahabharata*.', source: source('Routledge Encyclopedia of Modernism, Dharamvir Bharati', 'https://www.rem.routledge.com/articles/bharati-dharamvir-1926-1997') }
  ],
  factSources: [source('Routledge Encyclopedia of Modernism, Dharamvir Bharati', 'https://www.rem.routledge.com/articles/bharati-dharamvir-1926-1997'), source('National Book Trust India, Dharamvir Bharati journalism', 'https://www.nbtindia.gov.in/writereaddata/attachment/wednesday-august-10-202212-10-25-pmmay-to-june-2022.pdf')],
  influenceNote: 'Bharati connected literary writing with popular Hindi journalism, helping shape both the modern novel and a broad public readership. His writing moves between private emotional conflict and larger ethical or historical questions, while his long editorship of *Dharmayug* influenced Hindi cultural life.',
  signatureTerm: 'Modern Hindi literature and literary journalism'
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 2 author profiles.`);
