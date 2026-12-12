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
  'The Lusiads (Luís de Camões)': {
    description: 'Camões’s national epic follows Vasco da Gama’s voyage around Africa toward India, while its narrator moves between the expedition, Portugal’s past, and episodes from classical mythology. Across ten cantos, the poem celebrates the ambition and seamanship behind Portuguese maritime expansion, yet its layered voices and shifting perspectives also leave room for reflection on the human costs and uncertainties of empire. It remains one of the defining works of Renaissance Portuguese literature.',
    context: 'The Portuguese title *Os Lusíadas* refers to the Lusitanians, the ancient people associated with Portugal. First published in 1572, the ten-canto epic is written in ottava rima; English wording varies significantly by translator.',
    src: source('Library of Congress, first edition of Os Lusíadas (1572)', 'https://www.loc.gov/item/2021666936/'),
    fact: 'Camões’s own life is poorly documented. The National Pantheon treats the story that he composed part of the epic in a Macau cave as tradition, not established fact.',
    factSrc: source('Portugal National Pantheon, Luís de Camões', 'https://www.panteaonacional.gov.pt/en/homenageados/luis-de-camoes'),
    pending: 'Quotation pending: identify the English translator and edition; the poem’s wording differs substantially across translations.'
  },
  'Selected Poems (Fernando Pessoa)': {
    description: 'Pessoa’s poetry can sound like the work of several sharply different writers: the pastoral clarity of Alberto Caeiro, the classical restraint of Ricardo Reis, the restless modernity of Álvaro de Campos, and the voice published under Pessoa’s own name. A selection lets these voices answer and unsettle one another, turning questions of identity, thought, and feeling into the subject as well as the method of the poems. Anthologies differ in which poems and translators they include.',
    context: '“Selected Poems” names more than one English anthology. Penguin’s edition, translated by Jonathan Griffin, presents poems under Pessoa’s name and three principal heteronyms; Richard Zenith’s later *Fernando Pessoa & Co.* has a different selection and translation.',
    src: source('Penguin Classics, Selected Poems; Grove Atlantic, Fernando Pessoa & Co.', 'https://www.penguin.co.uk/books/57186/selected-poems-by-fernando-pessoa-translated-with-an-introduction-by-jonathan-griffin/9780141184333'),
    fact: 'Pessoa’s three best-known heteronyms were not simple pen names: he gave each a distinct poetic identity and worldview, while continuing to publish under his own name.',
    factSrc: source('Casa Fernando Pessoa, biography; Poetry Foundation, Fernando Pessoa', 'https://www.casafernandopessoa.pt/en/fernando-pessoa/biography/'),
    pending: 'Quotation pending: identify the anthology and translator represented in the catalog before selecting a poem or quoting its English wording.'
  },
  'Selected Poems (Sophia de Mello Breyner Andresen)': {
    description: 'Sophia de Mello Breyner Andresen’s poems return to the sea, light, childhood, classical myth, and the moral demand for justice. Their clear, controlled language often makes the natural world feel both immediate and charged with ethical meaning. Because several English-language books gather her poetry under “Selected Poems,” the contents and translation choices depend on the specific edition.',
    context: 'One documented anthology, *The Perfect Hour*, translates poems from *Dia do Mar* and *O Nome das Coisas*, with translations by Colin Rorrison edited by Margaret Jull Costa. Other selected-poem volumes use different poems and translators; the catalog edition is not specified.',
    src: source('National Library of New Zealand, The Perfect Hour: Selected Poems', 'https://natlib.govt.nz/records/35815937'),
    fact: 'Andresen opposed Portugal’s Estado Novo regime and entered public politics after the Carnation Revolution, while drawing on classical culture and the sea throughout her poetry.',
    factSrc: source('Portugal National Pantheon, Sophia de Mello Breyner Andresen', 'https://www.panteaonacional.gov.pt/homenageados/sophia-de-mello-breyner-andresen'),
    pending: 'Quotation pending: several selections and English translators exist; identify the edition and verify the chosen poem’s translation before quoting.'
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

authors['Luís de Camões'] = {
  born: 'Probably 1524 or 1525, Portugal; died 10 June 1580, Lisbon, Portugal. His birthplace is uncertain.',
  lifeNote: 'Luís Vaz de Camões is the central poet of the Portuguese Renaissance, but the surviving record of his life is thin and was supplemented by biographical accounts written after his death. He served in Portugal’s military world and spent years in the Indian Ocean, including Goa and Macau, before returning to Lisbon. His epic *Os Lusíadas* appeared in 1572; he also wrote influential lyric poetry and drama. Later stories about his travels and hardships should be treated cautiously where documentary support is absent.',
  funFacts: [
    { kind: 'a national epic in ten cantos', text: '*Os Lusíadas* celebrates Vasco da Gama’s voyage to India while weaving in Portuguese history and classical mythology; its 1572 first edition survives in major library collections.', source: source('Library of Congress, first edition of Os Lusíadas', 'https://www.loc.gov/item/2021666936/') },
    { kind: 'life and legend', text: 'Even Camões’s birthplace is uncertain, and the National Pantheon labels the famous Macau cave composition story as tradition rather than settled biography.', source: source('Portugal National Pantheon, Luís de Camões', 'https://www.panteaonacional.gov.pt/en/homenageados/luis-de-camoes') }
  ],
  factSources: [source('Portugal National Pantheon, Luís de Camões', 'https://www.panteaonacional.gov.pt/en/homenageados/luis-de-camoes'), source('Library of Congress, first edition of Os Lusíadas', 'https://www.loc.gov/item/2021666936/'), source('Portuguese National Library, Camões biography', 'https://livro.dglab.gov.pt/sites/DGLB/Portugues/autores/Paginas/PesquisaAutores1.aspx?AutorId=7172')],
  influenceNote: 'Camões helped establish the expressive reach of literary Portuguese and became central to how Portugal narrates its Renaissance and maritime past. *Os Lusíadas* has had lasting influence as an epic, while his lyric poetry shows a range that cannot be reduced to national celebration.',
  signatureTerm: 'Portuguese Renaissance epic and lyric poetry'
};
authors['Fernando Pessoa'] = {
  born: '13 June 1888, Lisbon, Portugal · died 30 November 1935, Lisbon, Portugal.',
  lifeNote: 'Fernando Pessoa spent much of his childhood in Durban, South Africa, where he received an English-language education, then returned to Lisbon and worked as a commercial translator. He wrote in Portuguese and English, often after office hours, and built an unusual literary world around heteronyms—fictional authors with distinct styles, biographies, and outlooks. Most of his writing remained unpublished during his life; the papers left in his trunk shaped the posthumous discovery and editing of a vast body of work.',
  funFacts: [
    { kind: 'a literary world of multiple authors', text: 'Pessoa’s heteronyms included Alberto Caeiro, Ricardo Reis, and Álvaro de Campos; he presented their poetry as distinct voices within a larger “drama in people.”', source: source('Casa Fernando Pessoa, biography', 'https://www.casafernandopessoa.pt/en/fernando-pessoa/biography/') },
    { kind: 'one Portuguese book in his lifetime', text: '*Mensagem* was the only Portuguese-language book Pessoa saw published before his death; much of his poetry and prose appeared later from his archive.', source: source('Casa Fernando Pessoa, biography', 'https://www.casafernandopessoa.pt/en/fernando-pessoa/biography/') }
  ],
  factSources: [source('Casa Fernando Pessoa, biography', 'https://www.casafernandopessoa.pt/en/fernando-pessoa/biography/'), source('Poetry Foundation, Fernando Pessoa', 'https://www.poetryfoundation.org/poets/fernando-pessoa'), source('Grove Atlantic, Fernando Pessoa & Co.', 'https://groveatlantic.com/book/fernando-pessoa-co/')],
  influenceNote: 'Pessoa transformed modern Portuguese poetry through linguistic experimentation and the creation of sustained alternate authorial voices. His archive continues to shape how editors and translators understand the boundaries between a single writer, a persona, and a body of work.',
  signatureTerm: 'Modernist poetry and heteronymy'
};
authors['Sophia de Mello Breyner Andresen'] = {
  born: '6 November 1919, Porto, Portugal · died 2 July 2004, Lisbon, Portugal.',
  lifeNote: 'Sophia de Mello Breyner Andresen studied classical philology in Lisbon and published her first poetry collection in 1944. She wrote poetry, short fiction, essays, drama, and books for children, and translated Greek tragedy, Shakespeare, Dante, and other writers. Her work joins precise images of the sea and natural world with classical myth and a strong concern for justice. She opposed the Estado Novo dictatorship and entered politics after the Carnation Revolution; in 1999 she became the first Portuguese woman to receive the Camões Prize.',
  funFacts: [
    { kind: 'classical translator', text: 'Andresen translated Euripides, Shakespeare, Claudel, and Dante as well as writing her own poetry and fiction.', source: source('Porto Editora, Sophia de Mello Breyner Andresen biography', 'https://www.portoeditora.pt/autor/sophia-de-mello-breyner-andresen/652') },
    { kind: 'poet in public life', text: 'She opposed the Estado Novo regime and was elected to Portugal’s Constituent Assembly after the 1974 revolution.', source: source('Portugal National Pantheon, Sophia de Mello Breyner Andresen', 'https://www.panteaonacional.gov.pt/homenageados/sophia-de-mello-breyner-andresen') }
  ],
  factSources: [source('Porto Editora, Sophia de Mello Breyner Andresen biography', 'https://www.portoeditora.pt/autor/sophia-de-mello-breyner-andresen/652'), source('Portugal National Pantheon, Sophia de Mello Breyner Andresen', 'https://www.panteaonacional.gov.pt/homenageados/sophia-de-mello-breyner-andresen'), source('Library of Congress, Sophia de Mello Breyner Andresen', 'https://www.loc.gov/item/n85180352/sophia-de-mello-breyner-andresen-portugal-1919-2004/')],
  influenceNote: 'Andresen is one of Portugal’s central twentieth-century poets. Her clear, image-rich poems bring the sea, classical inheritance, and ethical attention into a lasting conversation, while her public opposition to dictatorship connected poetic clarity with civic responsibility.',
  signatureTerm: 'Portuguese poetry, classical myth, and the sea'
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 3 author profiles.`);
