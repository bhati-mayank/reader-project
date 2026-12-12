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
  'Six Acres and a Third (Fakir Mohan Senapati)': {
    description: 'In colonial-era Odisha, the struggle over a small parcel of land opens onto a much larger contest over law, money, status, and survival. A calculating local landlord turns new legal arrangements to his advantage, and the novel follows the people whose lives are reshaped as property changes hands. Senapati’s lively narrator uses satire and village detail to give this account of rural society a sharp, often comic edge.',
    context: 'The Odia original, *Chha Mana Atha Guntha*, was published in 1902. “Six Acres and a Third” names the plot of land at the center of the novel; the UC Press edition is translated by Rabi Shankar Mishra, Satya P. Mohanty, Jatindra K. Nayak, and Paul St.-Pierre.',
    src: source('University of California Press, Six Acres and a Third', 'https://www.ucpress.edu/books/six-acres-and-a-third/pdf'),
    fact: 'Senapati deliberately plays with both British and Indian literary conventions, giving the novel a distinctive village narrator and a “view from below” of colonial society.',
    factSrc: source('University of California Press, Six Acres and a Third', 'https://www.ucpress.edu/books/six-acres-and-a-third/pdf'),
    pending: 'Quotation pending: the catalog does not identify which English translation is used; verify wording in the chosen edition first.'
  },
  'Paraja (Gopinath Mohanty)': {
    description: 'Among the Paraja people of Odisha, a family’s efforts to hold on to its land and freedom meet the pressures of debt, state authority, and outside exploitation. Gopinath Mohanty draws on his close knowledge of tribal languages and life to portray a community in the midst of social change, with attention to its customs, relationships, and distinct ways of understanding the world. The novel’s tragedy grows from the clash between vulnerable people and systems that steadily narrow their choices.',
    context: 'The Odia novel was written in the 1940s; the English translation is by Bikram K. Das and was published by Oxford University Press and later Faber & Faber. The author’s site describes the book as a portrait of Paraja life and the struggle between the exploited and those who exploit them.',
    src: source('Gopinath Mohanty official literary archive, Paraja', 'https://gopinathmohanty.in/literary-creations/immortal-novels/paraja/'),
    fact: 'Mohanty encountered Paraja and Kondh communities while serving as an administrator in Koraput district, learned their languages, and made tribal life a major subject of his fiction and research.',
    factSrc: source('Gopinath Mohanty official literary archive, Life Sketch', 'https://gopinathmohanty.in/life-sketch/'),
    pending: 'Quotation pending: identify the Bikram K. Das translation and verify a passage and page locator before quoting.'
  },
  'The Moth-Eaten Howdah of the Tusker (Indira Goswami)': {
    description: 'In a South Kamrup sattra, or Vaishnavite monastery, an old social order is beginning to crack under the pressures of poverty, changing politics, and reform. Goswami follows people caught between inherited authority and an uncertain future, including women whose lives are constrained by the institution’s customs. The image of a tusker’s termite-eaten howdah becomes a resonant emblem for a tradition whose outward dignity can no longer hide its decay.',
    context: 'The novel was first written in Assamese as *Dontal Hatir Une Khowa Howdah*; Goswami translated it into English herself. It is set in a sattra in South Kamrup and examines widowhood and social change in Assamese society.',
    src: source('The Guardian, Indira Goswami obituary; Google Books, The Moth-Eaten Howdah of the Tusker', 'https://www.theguardian.com/books/2011/dec/21/indira-goswami'),
    fact: 'Goswami’s own experience of widowhood informed her interest in the subject, but she also lived with widows in Vrindavan and used research rather than treating personal experience as a substitute for theirs.',
    factSrc: source('The Guardian, Indira Goswami obituary', 'https://www.theguardian.com/books/2011/dec/21/indira-goswami'),
    pending: 'Quotation pending: Goswami translated the novel herself, but a passage and page locator still need to be checked in the catalog’s English edition.'
  },
  'Selected Poems (Sitakant Mahapatra)': {
    description: 'This collection offers a way into Sitakant Mahapatra’s Odia poetry, which draws on regional memory, landscape, and cultural tradition while engaging with modern life. Mahapatra’s work is especially associated with attentive portrayals of Odisha and with his scholarship on oral poetry among tribal communities. Several books and translations use the title *Selected Poems*, so the exact contents and English wording depend on the edition represented in the catalog.',
    context: 'The Library of Congress lists Mahapatra’s poetry collections and English translations, including *The Ruined Temple and Other Poems*, as well as his studies and translations of Indian tribal oral poetry. The catalog does not identify which *Selected Poems* edition it means.',
    src: source('Library of Congress, South Asian Literary Recordings Project: Sitakant Mahapatra', 'https://www.loc.gov/acq/overseas-offices/delhi/salrp/sitakantmahapatra.html'),
    fact: 'Mahapatra is both a poet and a scholar of oral traditions; the Library of Congress describes his work on tribal societies as a significant part of his scholarly range.',
    factSrc: source('Library of Congress, South Asian Literary Recordings Project: Sitakant Mahapatra', 'https://www.loc.gov/acq/overseas-offices/delhi/salrp/sitakantmahapatra.html'),
    pending: 'Quotation pending: multiple collections and English translations are cataloged under or near this title; identify the exact volume and translator before quoting.'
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

authors['Fakir Mohan Senapati'] = {
  born: '13 January 1843, Mallikaspur, Balasore, Odisha, India · died 14 June 1918, Balasore, India.',
  lifeNote: 'Fakir Mohan Senapati grew up amid poverty and limited formal schooling, then taught, worked in administration, wrote, and helped build institutions for Odia-language education and publishing. He wrote poetry, stories, novels, essays, and school texts, and became a central figure in the effort to establish Odia as a literary language in its own right. His fiction brought ordinary people and social problems into modern Odia prose through humor, sharp observation, and formal experimentation.',
  funFacts: [
    { kind: 'language advocate', text: 'Senapati’s writing and public work helped strengthen Odia at a time when its distinct status as a language was being challenged.', source: source('Government of Odisha, Fakir Mohan Senapati; Odisha Review, Pioneer of Modern Odia Literature', 'https://odisha.gov.in/en/odisha-profile/eminent-personalities/fakir-mohan-senapati') },
    { kind: 'satirist of village life', text: '*Six Acres and a Third* combines comic narration with a critique of colonial law, landlord power, and the dispossession of rural people.', source: source('University of California Press, Six Acres and a Third', 'https://www.ucpress.edu/books/six-acres-and-a-third/pdf') }
  ],
  factSources: [source('Government of Odisha, Fakir Mohan Senapati', 'https://odisha.gov.in/en/odisha-profile/eminent-personalities/fakir-mohan-senapati'), source('University of California Press, Six Acres and a Third', 'https://www.ucpress.edu/books/six-acres-and-a-third/pdf')],
  influenceNote: 'Senapati is a founder of modern Odia prose fiction. His writing made the village, the common person, and the experience of colonial rule subjects for formally inventive literature, while his language activism helped protect Odia’s place in education and public life.',
  signatureTerm: 'Modern Odia prose and language advocacy'
};
authors['Gopinath Mohanty'] = {
  born: '20 April 1914, Nagabali, Cuttack district, Odisha, India · died 20 August 1991, San Jose, California, United States.',
  lifeNote: 'Gopinath Mohanty studied English literature and joined the Orissa Administrative Service in 1938. His postings in Koraput brought him into sustained contact with Paraja and Kondh communities; he learned their languages and wrote fiction and scholarship informed by their lives. He became one of modern Odia’s major prose writers, with novels, short stories, children’s books, plays, essays, and translations. He received the Jnanpith Award in 1974 and the Padma Bhushan in 1981.',
  funFacts: [
    { kind: 'administrator and field researcher', text: 'While posted in Koraput, Mohanty studied local languages and lifeways, an experience that informed *Paraja* and other works about tribal societies.', source: source('Gopinath Mohanty official literary archive, Life Sketch', 'https://gopinathmohanty.in/life-sketch/') },
    { kind: 'a wide literary range', text: 'His output included twenty-four novels, twelve short-story collections, books on tribal language and culture, and translations of works by Gorky, Tolstoy, and Tagore.', source: source('Gopinath Mohanty official literary archive, Life Sketch', 'https://gopinathmohanty.in/life-sketch/') }
  ],
  factSources: [source('Gopinath Mohanty official literary archive, Life Sketch', 'https://gopinathmohanty.in/life-sketch/'), source('Gopinath Mohanty official literary archive, Paraja', 'https://gopinathmohanty.in/literary-creations/immortal-novels/paraja/')],
  influenceNote: 'Mohanty expanded modern Odia fiction through psychologically rich novels grounded in Odisha’s landscapes, languages, and social worlds. His work on tribal culture and his portrayal of the Paraja and Kondh communities brought local knowledge into both literary and scholarly conversation.',
  signatureTerm: 'Odia fiction and tribal-life writing'
};
authors['Indira Goswami'] = {
  born: '14 November 1942, Guwahati, Assam, India · died 29 November 2011, Guwahati, India.',
  lifeNote: 'Indira Goswami, also known as Mamoni Raisom Goswami, was an Assamese novelist, short-story writer, scholar, and teacher. Raised in a Vaishnavite family connected to sattra life, she experienced widowhood at a young age and later made it a subject of sustained research and fiction. She taught in Delhi, wrote about social injustice and political violence, and played a mediating role in talks between the Indian government and the United Liberation Front of Assam. Her honors included the Sahitya Akademi and Jnanpith awards.',
  funFacts: [
    { kind: 'research behind the fiction', text: 'For her work on widows, Goswami lived for a period with widows in Vrindavan, using observation and research alongside her own experience.', source: source('The Guardian, Indira Goswami obituary', 'https://www.theguardian.com/books/2011/dec/21/indira-goswami') },
    { kind: 'public mediator', text: 'Goswami offered herself as a negotiator between the Indian government and the United Liberation Front of Assam, helping open several rounds of talks.', source: source('The Guardian, Indira Goswami obituary', 'https://www.theguardian.com/books/2011/dec/21/indira-goswami') }
  ],
  factSources: [source('The Guardian, Indira Goswami obituary', 'https://www.theguardian.com/books/2011/dec/21/indira-goswami'), source('Prime Minister of India archive, condolence message on Indira Goswami', 'https://archivepmo.nic.in/drmanmohansingh/pmmessageappeals.php?nodeid=363')],
  influenceNote: 'Goswami brought intimate accounts of widowhood, poverty, and social exclusion into Assamese literature while linking fiction with scholarship and public engagement. Her work translated regional conflicts and institutions into questions of power, gender, and human dignity that resonated beyond Assam.',
  signatureTerm: 'Assamese fiction, widowhood, and social justice'
};
authors['Sitakant Mahapatra'] = {
  born: '17 September 1937, Odisha, India.',
  lifeNote: 'Sitakant Mahapatra is an Odia poet, critic, and scholar whose work combines modern poetic practice with close attention to regional memory and tradition. Alongside his poetry, he studied and translated oral literature from tribal communities, including material from Santali traditions. He also held senior public-service and cultural roles. His honors include the Sahitya Akademi Award, the Jnanpith Award, and the Sahitya Akademi Fellowship.',
  funFacts: [
    { kind: 'poet and translator', text: 'Mahapatra’s English-language work includes *The Ruined Temple and Other Poems* and *Unending Rhythms*, a translation of Indian tribal oral poetry.', source: source('Library of Congress, South Asian Literary Recordings Project: Sitakant Mahapatra', 'https://www.loc.gov/acq/overseas-offices/delhi/salrp/sitakantmahapatra.html') },
    { kind: 'public literary service', text: 'His career included senior cultural and government posts as well as poetry and criticism, linking literary scholarship with public institutions.', source: source('Library of Congress, South Asian Literary Recordings Project: Sitakant Mahapatra', 'https://www.loc.gov/acq/overseas-offices/delhi/salrp/sitakantmahapatra.html') }
  ],
  factSources: [source('Library of Congress, South Asian Literary Recordings Project: Sitakant Mahapatra', 'https://www.loc.gov/acq/overseas-offices/delhi/salrp/sitakantmahapatra.html'), source('Sahitya Akademi, Fellowship for Sitakant Mahapatra', 'https://sahitya-akademi.gov.in/e-newsletter/October-December_2013_Newsletter.pdf')],
  influenceNote: 'Mahapatra has helped bring modern Odia poetry into national and international literary conversation while sustaining serious attention to Odisha’s cultural memory and tribal oral traditions. His work crosses creative writing, criticism, translation, and cultural administration.',
  signatureTerm: 'Odia poetry and tribal oral traditions'
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
