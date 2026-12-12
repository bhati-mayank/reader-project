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
  'Ganadevata (Tarashankar Bandyopadhyay)': {
    description: 'In a village of rural Bengal, craftsmen, farmers, landlords, and other residents find their inherited ways of life unsettled by changing economic and political forces. Tarashankar builds the novel from a community rather than a single hero, showing how class, custom, and livelihood shape the villagers’ choices. The title, often rendered as “the people as deity,” points toward the collective life at the center of this broad social portrait.',
    context: 'The Bengali title is also transliterated *Ganadebata*; English editions and references use more than one spelling. The novel is frequently paired with *Panchagram*, but editions can treat the texts differently. The cited Bengali edition presents them together, while Tarashankar’s account of village life draws on the social structures and changing economy of rural Bengal.',
    src: source('Banglapedia, Tarashankar Bandyopadhyay; Versoz, Ganadebata o Panchagram', 'https://en.banglapedia.org/index.php?lang=en&title=Bandyopadhyay%2C_Tarashankar'),
    fact: 'The title’s English renderings vary: “People as God” is a literal gloss, while the English translation has also appeared as *Ganadevata: The Temple Pavilion*.',
    factSrc: source('Edgepedia, Ganadevata; Triveni, review of Lila Ray translation', 'https://www.edgepedia.org/ganadevata'),
    pending: 'Quotation pending: verify wording in the catalog’s Bengali text or named English translation.'
  },
  'Banalata Sen (Jibanananda Das)': {
    description: 'The title poem follows a speaker who imagines centuries of wandering across historical landscapes before finding a brief, intimate rest in the presence of Banalata Sen. The collection takes its name from this meditation on travel, memory, and reprieve, while Das’s wider poetic world joins the landscape of Bengal to solitude and the passage of time. The figure’s identity has attracted speculation, but the poem’s editor-translator notes that she is fictional.',
    context: 'The poem first appeared in the Bengali magazine *Kavita* in 1935 and became the title poem of Das’s 1942 collection. The collection appeared in a later expanded form in 1952, so contents may differ by edition. The short quotation below is from Clinton B. Seely’s translation.',
    src: source('Clinton B. Seely, “Banalata Sen,” Parabaas; Banglapedia, Jibanananda Das', 'https://www.parabaas.com/jd/articles/seely_scent_banalata.shtml'),
    fact: 'The poem’s heroine is often treated as a real historical woman, but Seely’s notes state that there is no evidence for that identification and describe Banalata as fictional.',
    factSrc: source('Clinton B. Seely, “Banalata Sen,” Parabaas', 'https://www.parabaas.com/jd/articles/seely_scent_banalata.shtml'),
    quote: { text: 'Banalata Sen of Natore', attribution: 'Refrain; translated from Bengali by Clinton B. Seely', source: source('Clinton B. Seely, “Banalata Sen,” Parabaas', 'https://www.parabaas.com/jd/articles/seely_scent_banalata.shtml') }
  },
  'Selected Poems (Jibanananda Das)': {
    description: 'This selection introduces a Bengali modernist whose poems move between the intimate present and deep historical time. Images of rivers, fields, birds, and remembered places sit alongside solitude, urban unease, and the awareness of mortality. Das’s work is known for its sensuous rural landscapes and striking, sometimes dreamlike imagery; the range of any particular volume depends on its editor and translation.',
    context: 'Das’s poetry collections have been assembled and translated in different ways, and “Selected Poems” does not identify a single contents list or translator. Banglapedia traces his evolving style across collections including *Dhusar Pandulipi*, *Banalata Sen*, *Mahaprithibi*, and *Rupasi Bangla*; no anthology-specific contents are assumed here.',
    src: source('Banglapedia, Jibanananda Das', 'https://en.banglapedia.org/index.php?title=Das%2C_Jibanananda'),
    fact: 'Several major collections appeared after Das’s death, including *Rupasi Bangla*, composed earlier but published posthumously.',
    factSrc: source('Banglapedia, Jibanananda Das', 'https://en.banglapedia.org/index.php?title=Das%2C_Jibanananda'),
    pending: 'Quotation pending: the anthology contents and English translator are not identified in the catalog.'
  },
  'Godaan (Munshi Premchand)': {
    description: 'Hori, a poor North Indian farmer, longs to own a cow as a sign of household respectability. That wish becomes entangled with debt, social obligation, and the pressures imposed by landlords, moneylenders, and village customs, while a parallel urban storyline reveals other layers of privilege and reform. Premchand’s final completed novel turns a family’s ordinary hopes into a wide portrait of peasant life under colonial rule.',
    context: 'Published in Hindi in 1936, *Godaan* is also rendered *Godan* and translated as *The Gift of a Cow*. The title refers to a Hindu ritual gift of a cow, a motif tied to the novel’s material and moral concerns. English versions differ, so quotations should be tied to a named translation.',
    src: source('Cambridge, “Premchand and the Moral Economy of Peasantry in Colonial North India”; Penguin Random House India, Godan', 'https://www.cambridge.org/core/journals/modern-asian-studies/article/abs/premchand-and-the-moral-economy-of-peasantry-in-colonial-north-india1/D24C08ED2F11F5354C25FCA8A878FA9A'),
    fact: 'The novel places Hori’s village story alongside an urban strand involving educated professionals and business elites, connecting rural hardship to wider social structures.',
    factSrc: source('Meenakshi Mukherjee, “Representation and Resolution of the Women’s Question in Premchand’s Karambhumi and Godaan,” South Asia: Journal of South Asian Studies', 'https://www.tandfonline.com/doi/full/10.1080/02759527.2023.2173903'),
    pending: 'Quotation pending: the catalog does not name the English translation or edition.'
  },
  'Nirmala (Munshi Premchand)': {
    description: 'Young Nirmala’s future changes abruptly when a dowry crisis redirects her marriage toward a widower much older than she is. The household she enters is shaped by suspicion and unequal power, and Premchand follows the costs of a social arrangement that constrains both women and men. Rather than treating the dowry system as background, the novel makes it the force that drives an intimate family tragedy.',
    context: 'First serialized in a women’s journal and published as a novel in the late 1920s, *Nirmala* is a Hindi social novel about dowry, marriage, and women’s constrained choices. Oxford’s English edition is translated by Alok Rai and includes an afterword; the catalog does not confirm that edition, so translation-specific quotations remain open.',
    src: source('Oxford University Press India, Nirmala', 'https://india.oup.com/product/nirmala-9780195658262'),
    fact: 'Oxford’s edition emphasizes the novel’s reformist argument while also noting how melodrama shapes its critique of gender and social convention.',
    factSrc: source('Oxford University Press India, Nirmala', 'https://india.oup.com/product/nirmala-9780195658262'),
    pending: 'Quotation pending: verify an exact passage in the catalog’s edition and identify its translator.'
  },
  'Sevasadan (Munshi Premchand)': {
    description: 'Suman’s life is narrowed by a mismatched marriage and the expectations imposed on women in colonial-era North India. Her changing circumstances bring her into the world of courtesans and later into a charitable institution, where questions of respectability, agency, and public morality become impossible to keep separate. Premchand uses her story to examine how respectable society condemns women while relying on the systems that restrict them.',
    context: 'Premchand first wrote the story in Urdu as *Bazaar-e-Husn* before the Hindi novel *Sevasadan* appeared in 1918. Oxford describes it as a novel engaged with debates about marriage, sexuality, prostitution, and social reform; titles and details differ across language versions.',
    src: source('Oxford University Press India, Sevasadan', 'https://indiauat.oup.com/product/sevasadan-9780195696585'),
    fact: 'The title *Sevasadan* means “House of Service”; the English edition uses it alongside an introduction that situates the work in the politics of early twentieth-century gender reform.',
    factSrc: source('Oxford University Press India, Sevasadan', 'https://indiauat.oup.com/product/sevasadan-9780195696585'),
    pending: 'Quotation pending: the catalog’s language edition and English translator are not specified.'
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
authors['Tarashankar Bandyopadhyay'] = {
  born: '23 July 1898, Labhpur, Birbhum, Bengal Presidency (now West Bengal, India)',
  lifeNote: 'Tarashankar left college after joining the Non-Cooperation Movement and was imprisoned for political activity in 1930. He later served in the West Bengal Legislative Assembly and Rajya Sabha. His fiction repeatedly examined rural Bengal’s class relations, communal conflict, political change, and the tension between custom and modernity.',
  funFacts: [
    { kind: 'career', text: 'He worked across novels, short fiction, plays, essays, and memoir, and also painted in later life.', source: source('Banglapedia, Tarashankar Bandyopadhyay', 'https://en.banglapedia.org/index.php?lang=en&title=Bandyopadhyay%2C_Tarashankar') },
    { kind: 'recognition', text: 'His major honors included the Sahitya Akademi and Jnanpith awards and the Padma Bhushan.', source: source('Banglapedia, Tarashankar Bandyopadhyay', 'https://en.banglapedia.org/index.php?lang=en&title=Bandyopadhyay%2C_Tarashankar') }
  ],
  factSources: [source('Banglapedia, Tarashankar Bandyopadhyay', 'https://en.banglapedia.org/index.php?lang=en&title=Bandyopadhyay%2C_Tarashankar')],
  influenceNote: 'A leading Bengali novelist of the twentieth century, Tarashankar gave sustained literary attention to rural communities and the economic and political forces reshaping them. His fiction helped make the social histories of Bengal’s villages central to modern Bengali prose.',
  signatureTerm: 'Rural Bengali social fiction'
};
authors['Jibanananda Das'] = {
  born: '17 February 1899, Barisal, Bengal Presidency (now Barishal, Bangladesh)',
  lifeNote: 'Das studied English literature through postgraduate level and made his living teaching at colleges in Bengal and Delhi. His mother, Kusumkumari Das, was a poet. Though he published steadily, his modernist style received fuller recognition after his death in 1954 following a tram accident in Kolkata.',
  funFacts: [
    { kind: 'career', text: 'He began teaching English at Calcutta City College in 1922 and held posts at several colleges during a frequently interrupted academic career.', source: source('Banglapedia, Jibanananda Das', 'https://en.banglapedia.org/index.php?title=Das%2C_Jibanananda') },
    { kind: 'literary history', text: 'His collection *Banalata Sen* appeared in 1942; the poem of the same name had first been published in 1935.', source: source('Banglapedia, Jibanananda Das; Clinton B. Seely, Parabaas', 'https://en.banglapedia.org/index.php?title=Das%2C_Jibanananda') }
  ],
  factSources: [source('Banglapedia, Jibanananda Das', 'https://en.banglapedia.org/index.php?title=Das%2C_Jibanananda')],
  influenceNote: 'A central figure in Bengali modernist poetry, Das developed a style that joined rural landscapes and inherited cultural memory with urban solitude, uncertainty, and mortality. His work influenced later Bengali poets and became an important source of cultural imagination in Bangladesh.',
  signatureTerm: 'Bengali modernist poetry'
};
authors['Munshi Premchand'] = {
  born: '31 July 1880, Lamhi, near Benares (now Varanasi, Uttar Pradesh, India)',
  lifeNote: 'Born Dhanpat Rai Shrivastava, Premchand lost his mother at eight and grew up amid financial hardship. He worked as a teacher and school administrator, first published as Nawab Rai, and resigned from government service during the Non-Cooperation Movement in 1921. He wrote in both Urdu and Hindi and helped shape the modern short story and social novel in both literary traditions.',
  funFacts: [
    { kind: 'early life', text: 'His patriotic short-story collection *Soz-e Watan* drew the colonial authorities’ attention; publisher Penguin India recounts that the episode led to his use of the name Premchand.', source: source('Penguin Random House India, The Life of Munshi Premchand', 'https://www.penguin.co.in/the-life-of-munshi-premchand/') },
    { kind: 'publishing', text: 'He founded Saraswati Press and later edited journals including *Hans* and *Jagaran* while continuing his fiction and public writing.', source: source('Penguin Random House India, The Life of Munshi Premchand', 'https://www.penguin.co.in/the-life-of-munshi-premchand/') }
  ],
  factSources: [source('Penguin Random House India, The Life of Munshi Premchand', 'https://www.penguin.co.in/the-life-of-munshi-premchand/'), source('Oxford University Press India, Nirmala', 'https://india.oup.com/product/nirmala-9780195658262')],
  influenceNote: 'Premchand is a foundational writer in the Hindi–Urdu canon. His fiction brought peasants, workers, women, and marginalized communities into a realist social literature that influenced generations of writers across both languages.',
  signatureTerm: 'Hindi–Urdu social realism'
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 3 author profiles.`);
