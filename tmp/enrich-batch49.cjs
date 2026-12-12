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
  'Rickshaw Boy (Lao She)': {
    description: 'Xiangzi arrives in Beijing determined to work hard enough to own a rickshaw of his own. Each time he thinks he has moved closer to that modest independence, forces beyond his control strip it away, and the strain begins to alter how he sees other people and himself. Lao She follows the puller through the city’s streets and labor hierarchy with sharp attention to speech and daily survival, making one worker’s story a portrait of a society that offers effort little protection.',
    context: 'Lao She’s *Luotuo Xiangzi* first appeared in serial form in the 1930s. It circulates in English as *Rickshaw Boy*, *Rickshaw*, and *Camel Xiangzi*; translators and editions differ, and an early version under the title *Rickshaw Boy* was substantially reshaped by its translator. Since the catalog does not identify an edition, this synopsis avoids quoting translated wording.',
    src: source('Chinese University of Hong Kong Press, Camel Xiangzi; University of Warwick, study of translations of Rickshaw Boy', 'https://cup.cuhk.edu.hk/index.php?path=69&product_id=676&route=product%2Fproduct'),
    fact: 'The title points to the protagonist Xiangzi’s association with camels; his name and the book’s English title vary with the translation chosen.',
    factSrc: source('University of Warwick, study of translations of Rickshaw Boy', 'https://wrap.warwick.ac.uk/id/eprint/126431/1/WRAP-Peripheral-urbanism-imperial-maturity-Vandertop-2019.pdf'),
    pending: 'Quotation pending: English versions differ considerably; identify the catalog edition and translator before quoting.'
  },
  'Family (Ba Jin)': {
    description: 'In a wealthy Chengdu household, three brothers come of age under a grandfather whose authority reaches into their education, marriages, and futures. Juehui pushes toward independence, Juemin resists an arranged match, and Juexin tries to meet family obligations even as they narrow his choices. Ba Jin makes the household a pressure point between inherited hierarchy and the New Culture generation’s hopes for change, while each brother responds to that conflict differently.',
    context: 'The novel first appeared as a serial in 1931–32 under the title *Torrent* and was published as *Family* in book form in 1933. It opens Ba Jin’s *Torrent* trilogy. The English version used in the catalog is unspecified; Sidney Shapiro and Olga Lang translations differ, including in textual basis and restored passages.',
    src: source('Ohio State University, MCLC Resource Center, review of Fact in Fiction; East Asian Literature in Translation, Family', 'https://u.osu.edu/mclc/book-reviews/ransmeier/'),
    fact: 'Ba Jin drew on the world of his own family while shaping a novel that reached young readers with its portrayal of generational conflict and the desire for personal agency.',
    factSrc: source('Oxford Research Encyclopedia, Ba Jin (1904–2005); Stanford University Press, Fact in Fiction', 'https://doi.org/10.1002/9781405198073.wbierp1759'),
    pending: 'Quotation pending: editions and translations vary; the catalog does not specify a translator or text.'
  },
  'Border Town (Shen Congwen)': {
    description: 'In the riverside town of Chadong, Cuicui grows up with her grandfather, the old ferryman who carries travelers across the river. Her quiet life is shaped by a tender, uncertain courtship with two brothers from a local boatman family and by the songs that connect the young people across the water. Shen Congwen gives the village its own rhythms of work, weather, and custom, creating a pastoral setting whose calm surface holds the vulnerability of love and change.',
    context: 'Shen Congwen’s *Bian Cheng* was composed in 1933–34 and first serialized in 1934. Its title has been translated as *Border Town* and *The Frontier City*; the story takes place around Chadong in western Hunan, near the Sichuan border. Multiple English translations exist, including Jeffrey C. Kinkley’s annotated version, so wording and some cultural nuances are translation-specific.',
    src: source('Hong Kong Baptist University Library, Shen Congwen; Jeffrey C. Kinkley, study of Border Town translations', 'https://bcc.lib.hkbu.edu.hk/artcollection/kc-23-shencongwen/'),
    fact: 'Kinkley’s study compares four published English translations, appearing in 1936, 1947, 1962, and 2009, showing how the novel’s reception has been shaped by translation choices.',
    factSrc: source('Jeffrey C. Kinkley, comparison of published translations of Border Town', 'https://www.sav.sk/journals/uploads/112613172_Kinkley.pdf'),
    pending: 'Quotation pending: the catalog does not specify which of the several English translations it represents.'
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
  if (item.pending && !record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: item.pending });
  updated++;
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);
authors['Lao She'] = {
  born: 'Born Shu Qingchun in Beijing in 1899 · died in Beijing in 1966.',
  lifeNote: 'Lao She grew up in a poor Manchu family in Beijing and became a teacher before leaving in 1924 to teach Chinese in London. There he began writing the novels that made his name; after returning to China, he continued to write fiction and later became an important playwright. His close ear for Beijing speech, humor, and street life gave works such as *Rickshaw Boy* their distinctive texture. The Beijing Municipal Government recognized him as a “People’s Artist” in 1951. During the Cultural Revolution he was publicly attacked; accounts of his death are often reported with uncertainty, so this profile does not treat the disputed circumstances as settled.',
  funFacts: [
    { kind: 'A teacher in London who became a novelist', text: 'Lao She taught Chinese at the School of Oriental and African Studies in London from 1924 and began writing novels during those years.', source: source('English Heritage, Lao She blue plaque; Hong Kong Baptist University Library, Lao She', 'https://www.english-heritage.org.uk/visit/blue-plaques/lao-she') },
    { kind: 'Beijing speech as literary material', text: 'His writing is known for its humor, colloquial voice, and close representation of Beijing life.', source: source('Hong Kong Baptist University Library, Lao She', 'https://bcc.lib.hkbu.edu.hk/artcollection/kc-14-laoshe/') },
    { kind: 'The title “People’s Artist”', text: 'In 1951, the Beijing Municipal Government honored him with the title “People’s Artist.”', source: source('Hong Kong Baptist University Library, Lao She', 'https://bcc.lib.hkbu.edu.hk/artcollection/kc-14-laoshe/') }
  ],
  factSources: [source('English Heritage, Lao She blue plaque', 'https://www.english-heritage.org.uk/visit/blue-plaques/lao-she'), source('Hong Kong Baptist University Library, Lao She', 'https://bcc.lib.hkbu.edu.hk/artcollection/kc-14-laoshe/')],
  influenceNote: 'Lao She is a major modern Chinese novelist and playwright whose work made Beijing’s speech, neighborhoods, and ordinary lives central literary subjects. He joined social observation to humor and theatrical vitality; *Rickshaw Boy* and *Teahouse* continue to be read and staged as defining works of twentieth-century Chinese literature.',
  signatureTerm: { term: 'Beijing vernacular', summary: 'Everyday speech and local idiom used as a precise literary medium.', text: 'Lao She’s colloquial dialogue makes class, place, humor, and character audible, giving his fiction and drama a strong sense of urban life.' }
};
authors['Ba Jin'] = {
  born: 'Born Li Yaotang in 1904 · died in 2005.',
  lifeNote: 'Ba Jin, born Li Yaotang and also known as Li Feigan, grew up in a wealthy official family in Sichuan. As a young man he embraced anarchism, translated political writing, and later traveled to France, where he drafted his first novel. His fiction is better known than his political essays, especially *Family*, which turns the patriarchal household into a site of generational conflict and a demand for personal freedom. He became one of the most influential Chinese writers of the twentieth century; accounts of his work should preserve both the social idealism of his early writing and the complex historical uses later made of it.',
  funFacts: [
    { kind: 'A pen name shaped by anarchist thinkers', text: 'His pen name Ba Jin is commonly explained as drawing on the Chinese names for anarchists Mikhail Bakunin and Peter Kropotkin.', source: source('Oxford Research Encyclopedia, Ba Jin (1904–2005)', 'https://doi.org/10.1002/9781405198073.wbierp1759') },
    { kind: 'Writer and political translator', text: 'In the 1920s, Ba Jin translated anarchist texts into Chinese as well as writing fiction and essays.', source: source('Oxford Research Encyclopedia, Ba Jin (1904–2005)', 'https://doi.org/10.1002/9781405198073.wbierp1759') },
    { kind: 'The Torrent trilogy began with Family', text: 'The novel *Family* was the opening work in Ba Jin’s trilogy later known in English as *Torrent*.', source: source('East Asian Literature in Translation, Family', 'https://eastasianliteratureintranslation.com/2024/08/13/family-by-ba-jin-pa-chin/') }
  ],
  factSources: [source('Oxford Research Encyclopedia, Ba Jin (1904–2005)', 'https://doi.org/10.1002/9781405198073.wbierp1759'), source('Ohio State University, MCLC Resource Center, review of Fact in Fiction', 'https://u.osu.edu/mclc/book-reviews/ransmeier/')],
  influenceNote: 'Ba Jin became one of the most influential modern Chinese novelists. His early fiction put the conflict between individual freedom and patriarchal family authority into accessible, emotionally direct narratives that shaped generations of readers; his writing and translations also brought anarchist thought into Chinese public debate.',
  signatureTerm: { term: 'Family as social institution', summary: 'A household represented as a system that distributes authority, duty, and opportunity.', text: 'In *Family*, marriage arrangements and elder authority are private matters with broad consequences for young people’s ability to act.' }
};
authors['Shen Congwen'] = {
  born: 'Born Shen Yuehuan in Hunan in 1902 · died in Beijing in 1988.',
  lifeNote: 'Shen Congwen grew up in western Hunan and spent part of his youth with local military forces before traveling alone to Beijing in 1923. He began publishing fiction soon afterward and became known for stories and novels attentive to the people, speech, and landscapes of his home region. *Border Town* is his best-known work in English, but his output also included plays, essays, and poetry. After 1949 he stopped writing fiction and worked in historical research, especially on Chinese material culture and dress. His career shows how literary, regional, and scholarly work could coexist in a changing political climate.',
  funFacts: [
    { kind: 'From Hunan to Beijing as a young writer', text: 'Shen traveled from western Hunan to Beijing in 1923 and began publishing stories the following year.', source: source('Chinese University of Hong Kong, Renditions, Shen Congwen', 'https://www.cuhk.edu.hk/renditions/authors/shencw.html') },
    { kind: 'A second career in historical research', text: 'After ending his creative writing career in 1949, Shen devoted decades to research on Chinese historical artifacts and costume.', source: source('Academy of Chinese Studies, Shen Congwen', 'https://mainuat.chiculture.org.hk/en/china-five-thousand-years/2444') },
    { kind: 'A novel translated under several titles', text: '*Bian Cheng* has appeared in English as *Border Town* and *The Frontier City*, among other title choices.', source: source('Jeffrey C. Kinkley, comparison of published translations of Border Town', 'https://www.sav.sk/journals/uploads/112613172_Kinkley.pdf') }
  ],
  factSources: [source('Chinese University of Hong Kong, Renditions, Shen Congwen', 'https://www.cuhk.edu.hk/renditions/authors/shencw.html'), source('Academy of Chinese Studies, Shen Congwen', 'https://mainuat.chiculture.org.hk/en/china-five-thousand-years/2444'), source('Jeffrey C. Kinkley, comparison of published translations of Border Town', 'https://www.sav.sk/journals/uploads/112613172_Kinkley.pdf')],
  influenceNote: 'Shen is a major modern Chinese writer whose fiction made western Hunan’s local worlds central to national literature. His poetic, regionally grounded style helped broaden what modern Chinese fiction could represent, while *Border Town* remains a landmark of lyrical rural writing and a recurring point of entry for translators and international readers.',
  signatureTerm: { term: 'Native-soil fiction', summary: 'Writing grounded in a particular rural region, its customs, speech, environment, and social life.', text: 'Shen’s fiction makes local landscape and custom carry emotional meaning without reducing village characters to picturesque scenery.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 3 author profiles.`);
