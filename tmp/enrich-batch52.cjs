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
  'Anandamath (Bankim Chandra Chatterjee)': {
    description: 'During the Bengal famine of 1770, Mahendra and Kalyani are separated from their home and drawn into the forest world of a band of renunciant fighters. Their story moves between family survival and a larger revolt against colonial rule, with the monastery of the title offering both refuge and a political ideal. Bankim Chandra mixes historical romance, religious symbolism, and a vision of national belonging; the novel’s influential hymn carries a complex legacy shaped by its devotional language and later political use.',
    context: 'Published in Bengali in 1882 and set during the famine of 1770, the novel imagines a group of Hindu ascetics fighting the ruling powers of the period. The hymn “Vande Mataram” first appeared in the novel and later became India’s National Song. Its political and religious symbolism is historically important and has also been debated for the way the novel frames Hindu and Muslim identities.',
    src: source('Penguin Random House India, Anandamath, or The Sacred Brotherhood', 'https://www.penguin.co.in/book/anandamath-or-the-sacred-brotherhood/'),
    fact: 'The 2024 English translation by Julius J. Lipner received the A. K. Ramanujan Prize for Annotated Translation.',
    factSrc: source('Penguin Random House India, Anandamath, or The Sacred Brotherhood', 'https://www.penguin.co.in/book/anandamath-or-the-sacred-brotherhood/'),
    pending: 'Quotation pending: the edition and translator behind the catalog entry are not identified.'
  },
  'Kapalkundala (Bankim Chandra Chatterjee)': {
    description: 'Raised in a forest by a Tantric ascetic, Kapalkundala encounters Nabakumar after he becomes lost and is taken captive. Their meeting brings her into a social world whose customs and expectations are unfamiliar, and the novel follows the friction between her independence and the life imagined for her as a wife. Bankim gives the story the movement of a romance and suspense tale while asking what happens when someone formed outside society is expected to live by its rules.',
    context: 'First published in 1866, *Kapalkundala* is an early Bengali novel by Bankim Chandra Chattopadhyay. Its title character is raised in the forest by a Tantric ascetic before being rescued by Nabakumar; English versions differ in spelling and translation of the Bengali name.',
    src: source('Penguin Random House, Kapalkundala', 'https://www.penguinrandomhouse.com/books/831780/kapalkundala-by-bankimchandra-chatterjee/'),
    fact: 'The work is part of Bankim’s early sequence of historical and romantic novels that helped establish the Bengali novel as a major literary form.',
    factSrc: source('1911 Encyclopaedia Britannica, Chatterji; Penguin Random House India, Anandamath', 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Chatterji,_Bankim_Chandra'),
    pending: 'Quotation pending: identify which English translation is represented in the catalog before quoting.'
  },
  'Devdas (Sarat Chandra Chattopadhyay)': {
    description: 'Devdas and Parvati grow up as neighbors in a Bengali village, where childhood closeness eventually meets the boundaries of family rank, caste, and money. When Devdas leaves for Calcutta, each must reckon with the choices other people make around their relationship as well as with their own uncertainty. Sarat Chandra’s compact novel keeps its focus on how social standing and indecision shape private lives, giving its famous romance a sharper, more unsentimental edge than many later adaptations.',
    context: 'First published as a book in 1917, *Devdas* was written earlier and has been adapted many times for film. A 2026 English edition by SA Robbestad translates directly from Bengali and prints the source text alongside it; other translations and adaptations differ in wording and emphasis.',
    src: source('Ravn Press, Devdas', 'https://ravn.press/books/devdas-en'),
    fact: 'The Ravn edition notes that the Bengali novel has inspired about twenty film adaptations, while presenting a new translation grounded in a collated Bengali edition.',
    factSrc: source('Ravn Press, Devdas', 'https://ravn.press/books/devdas-en'),
    quote: { text: 'One day in Baishakh, at midday', attribution: 'Opening words; translated from Bengali by SA Robbestad', source: source('Ravn Press sample chapter, Devdas', 'https://ravn.press/books/devdas/read/chapter-1?lang=en') },
    pending: 'Quotation pending: the newly verified SA Robbestad line may not match the translation or edition used by this catalog.'
  },
  'Srikanta (Sarat Chandra Chattopadhyay)': {
    description: 'Srikanta narrates a life spent wandering between communities, occupations, and relationships, moving from childhood memories in Bengal to new encounters in Burma and beyond. His journeys bring him into contact with women whose choices challenge the social rules he grew up accepting, and the novel repeatedly asks whether he is observing life or avoiding a decision of his own. Published in four parts over more than a decade, it combines an episodic travel narrative with an unusually sustained attention to women’s inner lives.',
    context: 'Sarat Chandra published the four parts of *Srikanta* between 1917 and 1933. The novel is often described as autobiographical in style, but Srikanta remains a literary narrator rather than a documentary portrait. The English edition cited by Penguin presents an extended work whose content may vary in abridged or omnibus versions.',
    src: source('Penguin Random House India, Srikanta; Penguin Random House India, Saratchandra Omnibus Volume 1', 'https://www.penguin.co.in/book/srikanta/'),
    fact: 'The novel’s four installments appeared in 1917, 1918, 1927, and 1933, giving its wandering narrator a life that unfolds over a long publication span.',
    factSrc: source('Penguin Random House India, Saratchandra Omnibus Volume 1', 'https://www.penguin.co.in/book/saratchandra-omnibus-volume-1/'),
    pending: 'Quotation pending: the catalog does not specify which translation, installment, or abridgment it represents.'
  },
  'Aparajito (Bibhutibhushan Bandyopadhyay)': {
    description: 'Apu’s life opens beyond the village of *Pather Panchali* as he pursues education and the wider world. His school years and move to the city bring the promise of intellectual freedom, but also poverty, loneliness, and difficult family decisions. Bibhutibhushan follows him from adolescence into adulthood with close attention to the natural world and the changing relationships that pull him between home and ambition. The novel can be read on its own, though it gains another dimension as the second part of Apu’s story.',
    context: 'The Bengali novel *Aparajito* is the sequel to *Pather Panchali* and follows Apu’s adolescence and youth. It first appeared serially in the magazine *Probasi* and was published in two volumes in 1932. Gopa Majumdar translated the 1999 HarperCollins English edition; Satyajit Ray’s *Apu Trilogy* is a separate film adaptation, not a direct guide to every part of the novel.',
    src: source('Google Books, Aparajito (HarperCollins India, translated by Gopa Majumdar); Bibhutibhushan Bandyopadhyay biography', 'https://books.google.co.in/books/about/Aparajito.html?id=x4FjAAAAMAAJ'),
    fact: 'The novel’s long serial run and two-volume 1932 publication preceded the English edition by decades; it later formed part of the literary source for Satyajit Ray’s Apu films.',
    factSrc: source('About Him, Bibhutibhushan Bandyopadhyay; Penguin Random House India, author profile', 'https://bibhutibhushan.in/about-him/'),
    pending: 'Quotation pending: verify a passage in the Gopa Majumdar translation and confirm that the catalog uses this edition.'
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
authors['Bankim Chandra Chatterjee'] = {
  born: 'Born in Bengal in 1838 · died in Calcutta in 1894.',
  lifeNote: 'Bankim Chandra Chattopadhyay, often rendered in English as Bankim Chandra Chatterjee, studied at Hooghly and Presidency Colleges and entered the colonial civil service as a deputy magistrate. Alongside his official work, he developed Bengali prose fiction at a moment when the novel was becoming a new public form in the language. Works such as *Kapalkundala* and *Anandamath* joined historical romance to religious and political questions; *Anandamath* introduced “Vande Mataram,” which later became India’s National Song. The song and novel became powerful nationalist symbols, while the work’s religious imagery and representation of Hindu-Muslim relations remain important parts of its contested legacy.',
  funFacts: [
    { kind: 'A Bengali prose pioneer', text: 'Bankim is widely regarded as one of the foundational novelists in Bengali; his early novels helped establish the form in the language.', source: source('Penguin Random House India, Anandamath; Encyclopedia.com, Bankim Chandra Chatterjee', 'https://www.penguin.co.in/book/anandamath-or-the-sacred-brotherhood/') },
    { kind: 'Civil servant and novelist', text: 'He served as a deputy magistrate while writing fiction and essays, retiring from government service in 1891.', source: source('1911 Encyclopaedia Britannica, Chatterji', 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Chatterji,_Bankim_Chandra') },
    { kind: 'A novel gave rise to a national song', text: '“Vande Mataram” appeared in *Anandamath* and later became India’s National Song; the novel’s religious and political framing has also been debated.', source: source('Penguin Random House India, Anandamath; Encyclopedia.com, Bankim Chandra Chatterjee', 'https://www.penguin.co.in/book/anandamath-or-the-sacred-brotherhood/') }
  ],
  factSources: [source('Penguin Random House India, Anandamath, or The Sacred Brotherhood', 'https://www.penguin.co.in/book/anandamath-or-the-sacred-brotherhood/'), source('Encyclopedia.com, Bankim Chandra Chatterjee', 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/chatterjee-bankim-chandra'), source('1911 Encyclopaedia Britannica, Chatterji', 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Chatterji,_Bankim_Chandra')],
  influenceNote: 'Bankim helped make the modern Bengali novel a major vehicle for public debate and literary experimentation. His fiction shaped later nationalist language and Bengali prose, while its treatment of religious identity and nationhood continues to invite careful historical and political reading.',
  signatureTerm: { term: 'National romance', summary: 'A historical story that uses remembered or imagined pasts to debate the political meaning of a shared homeland.', text: 'In *Anandamath*, the historical setting, ascetic community, and hymn “Vande Mataram” join private adventure to a vision of national belonging.' }
};
authors['Sarat Chandra Chattopadhyay'] = {
  born: 'Born in Devanandapur, Bengal, on 15 September 1876 · died in Kolkata on 16 January 1938.',
  lifeNote: 'Sarat Chandra Chattopadhyay grew up in poverty in Bengal and could not continue his formal education after school. He worked in several administrative posts, including for the Burma Railway, while writing fiction that quickly found a broad readership. Novels such as *Devdas* and *Srikanta* place romance and wandering within the pressures of caste, family authority, gender, and economic security. His lucid prose and sympathy for women constrained by social custom made his fiction influential across Bengal and the wider subcontinent; his work’s popularity has also been reinforced by many later film adaptations.',
  funFacts: [
    { kind: 'A novelist whose education was cut short', text: 'Sarat Chandra passed the entrance examination but could not continue further studies because of poverty.', source: source('Banglapedia, Sharat Chandra Chattopadhyay; Penguin Random House India, Saratchandra Omnibus Volume 1', 'https://en.banglapedia.org/index.php/Chattopadhyay,_Sharat_Chandra') },
    { kind: 'Several working lives before literary fame', text: 'He worked for an estate settlement officer, translated at the Calcutta High Court, and later served as a clerk with the Burma Railway.', source: source('Banglapedia, Sharat Chandra Chattopadhyay', 'https://en.banglapedia.org/index.php/Chattopadhyay,_Sharat_Chandra') },
    { kind: 'An influential writer on women and social constraint', text: 'Banglapedia notes the recurring attention in his fiction to Bengali women and to discrimination, superstition, and social injustice.', source: source('Banglapedia, Sharat Chandra Chattopadhyay', 'https://en.banglapedia.org/index.php/Chattopadhyay,_Sharat_Chandra') }
  ],
  factSources: [source('Banglapedia, Sharat Chandra Chattopadhyay', 'https://en.banglapedia.org/index.php/Chattopadhyay,_Sharat_Chandra'), source('Penguin Random House India, Saratchandra Omnibus Volume 1', 'https://www.penguin.co.in/book/saratchandra-omnibus-volume-1/')],
  influenceNote: 'Sarat Chandra became one of the most widely read Bengali novelists of the early twentieth century. His accessible prose and attention to the emotional lives of women brought questions about caste, marriage, social hypocrisy, and personal freedom into popular fiction across South Asia.',
  signatureTerm: { term: 'Social-reform fiction', summary: 'A story that makes the costs of social custom visible through the private lives of its characters.', text: 'Sarat Chandra’s characters encounter caste, gender, family, and money as intimate forces that limit the choices available to them.' }
};
authors['Bibhutibhushan Bandyopadhyay'] = {
  born: 'Born in Muratipur, Bengal, on 12 September 1894 · died in 1950.',
  lifeNote: 'Bibhutibhushan Bandyopadhyay grew up in rural Bengal, attended village schools, and later studied at Ripon College in Calcutta. He worked as a teacher for much of his life while writing novels, short stories, travel writing, and diaries. His fiction is known for its closeness to rural landscapes and to the hopes and hardships of ordinary people. *Pather Panchali* introduced Apu’s family; *Aparajito* follows Apu through adolescence and young adulthood, widening the original village story into a reflection on education, ambition, loss, and home. The novels inspired Satyajit Ray’s celebrated film cycle, though the books and films differ in form and scope.',
  funFacts: [
    { kind: 'A schoolteacher who kept writing', text: 'After attending village schools and graduating from college, Bibhutibhushan taught for much of his working life while writing fiction.', source: source('About Him, Bibhutibhushan Bandyopadhyay; Penguin Random House India, author profile', 'https://bibhutibhushan.in/about-him/') },
    { kind: 'The Apu novels began as a long serial', text: '*Aparajito*, the sequel to *Pather Panchali*, was serialized in *Probasi* from 1929 to 1931 and published in two volumes in 1932.', source: source('About Him, Bibhutibhushan Bandyopadhyay', 'https://bibhutibhushan.in/about-him/') },
    { kind: 'A literary source transformed for cinema', text: 'The Apu novels inspired Satyajit Ray’s celebrated film trilogy; Ray’s adaptations are distinct works rather than a scene-by-scene version of the books.', source: source('Penguin Random House India, Bibhutibhushan Bandyopadhyay author profile', 'https://www.penguin.co.in/book_author/bibhutibhushan-bandopadhyay/') }
  ],
  factSources: [source('About Him, Bibhutibhushan Bandyopadhyay', 'https://bibhutibhushan.in/about-him/'), source('Penguin Random House India, Bibhutibhushan Bandyopadhyay', 'https://www.penguin.co.in/book_author/bibhutibhushan-bandopadhyay/')],
  influenceNote: 'Bibhutibhushan is one of the major Bengali novelists of the twentieth century. His patient attention to landscape, poverty, family, and wonder gave rural lives a central place in modern Indian fiction; the Apu novels have also become a lasting point of exchange between Bengali literature and world cinema.',
  signatureTerm: { term: 'Lyrical rural realism', summary: 'Realist storytelling attentive to landscape, material hardship, and the imaginative life of rural communities.', text: 'Bibhutibhushan’s village settings are active parts of the characters’ lives: they shape work, memory, curiosity, and the desire to leave or return.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 3 author profiles.`);
