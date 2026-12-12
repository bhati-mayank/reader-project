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
  'Selected Ghazals (Mirza Ghalib)': {
    description: 'Ghalib’s ghazals use the compact form of the Urdu lyric to hold ideas that often pull against one another: desire and doubt, wit and grief, earthly love and metaphysical uncertainty. His speakers question their own feelings as sharply as they question the world around them, making a couplet feel at once finished and open to interpretation. Because selections vary, this description points to recurring features of his ghazal poetry rather than a fixed anthology contents list.',
    context: 'Ghalib wrote in both Urdu and Persian and is now especially celebrated for his Urdu ghazals. A “Selected Ghazals” volume can represent different editors, texts, scripts, and English translations; quotations need the specific edition and translator.',
    src: source('Rekhta, Mirza Ghalib profile and ghazals', 'https://www.rekhta.org/poets/mirza-ghalib/profile'),
    fact: 'Ghalib himself valued his Persian writing highly, even though later readers have most widely embraced his Urdu verse.',
    factSrc: source('Rekhta, Mirza Ghalib profile', 'https://www.rekhta.org/poets/mirza-ghalib/profile'),
    pending: 'Quotation pending: identify the selected ghazal, text, and translator for this edition.'
  },
  'Selected Poetry (Mir Taqi Mir)': {
    description: 'Mir’s poetry is best known for the ghazal, where the language can sound direct and intimate even as it carries layered images of love, loss, and a city under siege. His work arose in an eighteenth-century Urdu literary world shaped by upheaval in Delhi and by later patronage in Lucknow. Since “Selected Poetry” may gather different forms and translations, no single poem or sequence is assumed here.',
    context: 'Mir’s Urdu verse survives in six divans, alongside Persian writing and work in other poetic forms. Selected English editions differ in what they include; the catalog does not name an editor or translator.',
    src: source('Urdu in Translation, Mir Taqi Mir: Life and Poetry', 'https://www.urduintranslation.com/guides/mir-taqi-mir'),
    fact: 'Mir also wrote *Zikr-e-Mir*, an autobiographical work in Persian, and a biographical dictionary of Urdu poets.',
    factSrc: source('Urdu in Translation, Mir Taqi Mir: Life and Poetry', 'https://www.urduintranslation.com/guides/mir-taqi-mir'),
    pending: 'Quotation pending: the anthology, poem, and translator are not identified.'
  },
  'Lihaaf and Other Stories (Ismat Chughtai)': {
    description: 'The title story, “Lihaaf” (“The Quilt”), is narrated by a child who notices unsettling changes in the household of a neglected begum and her husband. Chughtai uses the child’s limited understanding, the nighttime sounds, and the shadow of a quilt to approach female desire indirectly, without turning the story into a simple riddle. Other contents vary by edition, but the title story’s compressed domestic setting reveals how silence and respectability conceal unequal lives.',
    context: '“Lihaaf” first appeared in an Urdu literary journal in 1942 and led to an obscenity prosecution in the Lahore High Court in 1944. The story is now often discussed for its treatment of women’s desire and same-sex intimacy, while recent scholarship also stresses the child narrator’s vulnerability and the story’s layered point of view.',
    src: source('Nandi Bhatia, Law & Literature; “No one heard me!”, South Asian History and Culture', 'https://www.tandfonline.com/doi/full/10.1080/1535685X.2020.1721197'),
    fact: 'The 1944 prosecution helped turn the story into a public debate about the reach of literature, gender, and respectability in colonial society.',
    factSrc: source('Nandi Bhatia, Law & Literature', 'https://www.tandfonline.com/doi/full/10.1080/1535685X.2020.1721197'),
    pending: 'Quotation pending: collections use different English translations of “Lihaaf”; confirm the edition and translator.'
  },
  'River of Fire (Qurratulain Hyder)': {
    description: 'Across two and a half millennia, four recurring figures meet in changing forms as the subcontinent moves through political orders, faiths, migrations, romance, and war. Hyder links ancient and modern worlds through stories, letters, diaries, legends, and reflections on history, asking what cultural identity can mean when borders and regimes keep changing. The scale is panoramic, but its recurring lives give the historical sweep an intimate thread.',
    context: 'Hyder first published *Aag Ka Darya* in Urdu in 1959 and later reworked it into her English-language *River of Fire*. The English book is an authorial re-creation rather than a word-for-word translation, so wording and emphasis should be attributed to the specific edition.',
    src: source('New Directions, River of Fire; Sahapedia, Remembering Qurratulain Hyder', 'https://www.ndbooks.com/book/river-of-fire/'),
    fact: 'The English edition’s publisher describes its four recurring characters as crossing two and a half millennia, while Hyder herself adapted the novel for English readers.',
    factSrc: source('New Directions, River of Fire; Sahapedia, Remembering Qurratulain Hyder', 'https://www.ndbooks.com/book/river-of-fire/'),
    pending: 'Quotation pending: verify wording in Hyder’s English re-creation and the catalog edition.'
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
authors['Mirza Ghalib'] = {
  born: '27 December 1797, Agra, Mughal India',
  lifeNote: 'Mirza Asadullah Baig Khan was orphaned young and spent much of his adult life seeking financial support and court patronage. He lived through the decline of Mughal power and the violence of 1857 in Delhi, experiences recorded in letters as well as poetry. He wrote in Persian and Urdu, and was known for wit and a strong sense of his own literary standing.',
  funFacts: [
    { kind: 'writing', text: 'Ghalib wrote substantially in Persian and wished to be judged by that body of work, though his Urdu ghazals became his most enduring legacy.', source: source('Rekhta, Mirza Ghalib profile', 'https://www.rekhta.org/poets/mirza-ghalib/profile') },
    { kind: 'history', text: 'His letters are valued as intimate records of everyday life and the destruction of Delhi during the 1857 uprising and its aftermath.', source: source('Rekhta, Mirza Ghalib profile; Government of India, PIB tribute', 'https://www.rekhta.org/poets/mirza-ghalib/profile') }
  ],
  factSources: [source('Rekhta, Mirza Ghalib profile', 'https://www.rekhta.org/poets/mirza-ghalib/profile'), source('Press Information Bureau, Government of India, tribute to Ghalib', 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=23695')],
  influenceNote: 'Ghalib is one of the central poets of Urdu and Persian in South Asia. His ghazals combine inherited classical forms with philosophical uncertainty, sensuous imagery, and conversational wit, and his Urdu prose letters helped renew the language’s epistolary style.',
  signatureTerm: 'Urdu ghazal and prose letters'
};
authors['Mir Taqi Mir'] = {
  born: '1723, Agra, Mughal India',
  lifeNote: 'After his father’s death, Mir left Agra for Delhi in search of a livelihood. He wrote amid the repeated invasions and destruction that unsettled eighteenth-century Delhi, then moved to Lucknow in 1782 at the invitation of Nawab Asaf-ud-Daula. He spent the remainder of his life there and wrote in Urdu and Persian.',
  funFacts: [
    { kind: 'career', text: 'His collected Urdu verse is arranged in six divans; ghazals are the form for which he is most celebrated.', source: source('Urdu in Translation, Mir Taqi Mir: Life and Poetry', 'https://www.urduintranslation.com/guides/mir-taqi-mir') },
    { kind: 'other writing', text: 'Beyond poetry, he wrote the Persian autobiography *Zikr-e-Mir* and *Nikat-ush-Shuara*, a biographical dictionary of Urdu poets.', source: source('Urdu in Translation, Mir Taqi Mir: Life and Poetry', 'https://www.urduintranslation.com/guides/mir-taqi-mir') }
  ],
  factSources: [source('Urdu in Translation, Mir Taqi Mir: Life and Poetry', 'https://www.urduintranslation.com/guides/mir-taqi-mir')],
  influenceNote: 'Mir helped establish the expressive resources of the Urdu ghazal. His intimate diction and recurring images of love, loss, and ruined Delhi became a touchstone for later poets, including Ghalib.',
  signatureTerm: 'Classical Urdu ghazal'
};
authors['Ismat Chughtai'] = {
  born: '21 August 1915, Badayun, United Provinces, British India',
  lifeNote: 'Chughtai became a major Urdu writer within the Progressive Writers’ Movement, though she resisted its ideological rigidity. Her fiction and essays confronted gender, class, sexuality, and the limits placed on women’s lives. The controversy and obscenity case around “Lihaaf” became one visible episode in a much broader career as a short-story writer, novelist, essayist, and screenwriter.',
  funFacts: [
    { kind: 'literary life', text: 'She was part of a formative generation of Urdu short-story writers and is often grouped with Saadat Hasan Manto, Krishan Chander, and Rajinder Singh Bedi.', source: source('Sahapedia, Ismat Chughtai', 'https://www.sahapedia.org/ismat-chughtai') },
    { kind: 'independence', text: 'Although associated with the Progressive Writers’ Movement, Chughtai spoke against its orthodoxy and inflexibility.', source: source('Penguin Random House India, Ismat Chughtai author profile', 'https://www.penguin.co.in/book_author/ismat-chugtai-tr-asaduddin/') }
  ],
  factSources: [source('Sahapedia, Ismat Chughtai', 'https://www.sahapedia.org/ismat-chughtai'), source('Penguin Random House India, Ismat Chughtai author profile', 'https://www.penguin.co.in/book_author/ismat-chugtai-tr-asaduddin/')],
  influenceNote: 'Chughtai expanded what Urdu fiction could say about women’s bodies, choices, and social power. Her plainspoken, often comic realism helped shape feminist and queer readings of South Asian literature, while her work resists being reduced to a single controversial story.',
  signatureTerm: 'Urdu feminist realism'
};
authors['Qurratulain Hyder'] = {
  born: '20 January 1927, Aligarh, United Provinces, British India',
  lifeNote: 'Partition violence forced Hyder and her mother to leave for Karachi in 1947; she worked as a journalist, editor, and broadcaster in Pakistan and London before returning to India in 1961. She later edited magazines, translated English works into Urdu, taught as a visiting professor, and adapted some of her own fiction into English. Her writing repeatedly returned to the shared and contested cultural histories of the subcontinent.',
  funFacts: [
    { kind: 'career', text: 'She worked with the BBC in reporting, translation, and radio plays, and later edited *The Illustrated Weekly of India* with Khushwant Singh.', source: source('Sahapedia, Remembering Qurratulain Hyder', 'https://www.sahapedia.org/remembering-qurratulain-hyder') },
    { kind: 'translation', text: 'Hyder described her English versions as culturally and linguistically adapted re-creations, not strictly literal translations of her Urdu originals.', source: source('Sahapedia, Remembering Qurratulain Hyder', 'https://www.sahapedia.org/remembering-qurratulain-hyder') }
  ],
  factSources: [source('Sahapedia, Remembering Qurratulain Hyder', 'https://www.sahapedia.org/remembering-qurratulain-hyder'), source('New Directions, River of Fire', 'https://www.ndbooks.com/book/river-of-fire/')],
  influenceNote: 'Hyder transformed the historical novel in Urdu through a long civilizational perspective and formal experimentation. Her writing is central to debates about Partition, cultural memory, secularism, and the layered identities of South Asia.',
  signatureTerm: 'Urdu historical modernism'
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
