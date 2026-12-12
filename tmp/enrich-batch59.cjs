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
  'Hajar Churashir Maa (Mahasweta Devi)': {
    description: 'When Sujata learns that her son Brati has been killed and identified in the morgue only as Corpse No. 1084, her grief draws her into the political convictions he had kept apart from family life. As she tries to understand his commitment to the Naxalite movement, she also sees the comfortable household around her from a new angle. Mahasweta Devi makes one mother’s search a close, unsparing portrait of class, gender, and a society shaken by revolt.',
    context: 'The Bengali title means “Mother of 1084”; the English edition is published as *Mother of 1084*, translated by Samik Bandyopadhyay. The novel is set against the Naxalite agitation in 1970s Bengal and was written in the period of the movement.',
    src: source('University of Chicago Press / Seagull Books, Mother of 1084', 'https://press.uchicago.edu/ucp/books/book/distributed/M/bo14721754.html'),
    fact: 'The number in the title is the morgue’s identifier for Brati’s body; the novel follows Sujata as she reconstructs her son’s life and political commitment.',
    factSrc: source('University of Chicago Press / Seagull Books, Mother of 1084', 'https://press.uchicago.edu/ucp/books/book/distributed/M/bo14721754.html'),
    pending: 'Quotation pending: the catalog does not identify the Bengali edition or a specific English translation; verify wording against the intended edition before adding a quotation.'
  },
  'Breast Stories (Mahasweta Devi)': {
    description: 'This English-language collection brings together three stories—“Draupadi,” “Breast-Giver,” and “Behold the Bodice”—in which women’s bodies become sites of labor, exploitation, violence, and resistance. Mahasweta Devi’s unsparing fiction links intimate experience to the larger systems that shape it, while Gayatri Chakravorty Spivak’s translation preserves the collection’s political force across languages.',
    context: 'Seagull Books’ English collection is translated and introduced by Gayatri Chakravorty Spivak. Its contents include “Draupadi” (originally “Draupadi”), “Breast-giver” (“Stanadayini”), and “Behold the Bodice: Choli ke Picche.”',
    src: source('University of Chicago Press / Seagull Books, Breast Stories', 'https://press.uchicago.edu/ucp/books/book/distributed/B/bo19124560.html'),
    fact: 'The collection’s title refers to the shared bodily and political subject of its stories; its table of contents identifies the Bengali originals alongside Spivak’s English versions.',
    factSrc: source('University of Chicago Press / Seagull Books, Breast Stories', 'https://press.uchicago.edu/ucp/books/book/distributed/B/bo19124560.html'),
    pending: 'Quotation pending: although Gayatri Chakravorty Spivak’s translation is identified for this edition, a passage and page locator must still be checked in the text.'
  },
  'Pinjar (Amrita Pritam)': {
    description: 'Set during the Partition of India, *Pinjar* follows Puro, a young woman whose abduction leaves her caught between family, community, and a new life she never chose. Through her struggle to recover a sense of self amid communal violence, Amrita Pritam turns a personal story into a wider account of women’s vulnerability and agency during Partition. The Punjabi title means “skeleton,” an image of a person stripped of identity and will.',
    context: 'The Punjabi title *Pinjar* means “skeleton.” Penguin India’s English edition presents the novel as a Partition story centered on women’s suffering, choices, and survival; the catalog edition’s translator is not specified.',
    src: source('Penguin Random House India, Pinjar', 'https://www.penguin.co.in/book/pinjar-2/'),
    fact: 'Pritam became the first woman to receive the Sahitya Akademi Award in 1956, for her Punjabi poetry collection *Sunehure*; *Pinjar* is among her best-known novels.',
    factSrc: source('Sahitya Akademi, Amrita Pritam Fellowship profile; Penguin Random House India, Pinjar', 'https://sahitya-akademi.gov.in/library/fellowship_pdf/Amrita-Pritam.pdf'),
    pending: 'Quotation pending: the catalog does not name an English translator or edition, and wording varies between translations.'
  },
  'Selected Poems (Amrita Pritam)': {
    description: 'This anthology offers an English-language route into Amrita Pritam’s Punjabi poetry, whose range includes the upheaval of Partition, love, women’s experience, and the changing social world around her. The title is shared by multiple selections: one documented English edition was edited by Pritish Nandy and translated by several contributors, including Khushwant Singh, Krishna Gorowara, Suresh Kohli, Charles Brasch, Prabhakar Machwe, Mahendra Kulashrestha, and Pritam herself. The exact contents therefore depend on the edition.',
    context: 'Sahitya Akademi lists an English-language *Selected Poems* published by Bharatiya Jnanpith; a separate Dialogue Calcutta edition names Pritish Nandy as editor and multiple translators. Because the catalog does not identify an edition, its contents and translation credits should not be assumed.',
    src: source('Sahitya Akademi, Amrita Pritam Fellowship profile; Dialogue Calcutta edition record', 'https://sahitya-akademi.gov.in/library/fellowship_pdf/Amrita-Pritam.pdf'),
    fact: 'Pritam’s poetry moved from early collections toward modernist, socially engaged work; Sahitya Akademi’s profile notes how Partition and women’s perspectives shaped her writing.',
    factSrc: source('Sahitya Akademi, Amrita Pritam Fellowship profile', 'https://sahitya-akademi.gov.in/library/fellowship_pdf/Amrita-Pritam.pdf'),
    pending: 'Quotation pending: multiple anthologies and translators exist under this title; identify the catalog edition and check the poem and translation before quoting.'
  },
  'Loona (Shiv Kumar Batalvi)': {
    description: 'In this Punjabi verse play, Shiv Kumar Batalvi retells the story of Puran Bhagat from Loona’s point of view. Instead of treating her only as a villain in a familiar legend, the play asks readers to consider the young woman’s constrained position and the judgment imposed on her. Lyrical language and a shift in narrative sympathy turn inherited folklore into a modern argument about gender, desire, and moral responsibility.',
    context: 'Published in Punjabi in 1965, *Loona* reworks the Puran Bhagat legend from the woman’s perspective. It won the 1967 Sahitya Akademi Award for Punjabi verse-play; English renderings vary, so quotations need a named translation.',
    src: source('Sahitya Akademi Awards; Punjab Lalit Kala Akademi, Shiv Kumar Batalvi profile', 'https://www.sahitya-akademi.gov.in/awards/akademi%20samman_suchi.jsp'),
    fact: 'Batalvi received the Sahitya Akademi Award for *Loona* at age thirty-one; the Punjab Lalit Kala Akademi account notes that he began writing and singing his own Punjabi poems while studying in Qadian.',
    factSrc: source('Punjab Lalit Kala Akademi, Shiv Kumar Batalvi exhibition and biography', 'https://punjablalitkalaakademi.com/%E0%A8%B6%E0%A8%BF%E0%A8%B5-%E0%A8%95%E0%A9%81%E0%A8%AE%E0%A8%BE%E0%A8%B0-%E0%A8%AC%E0%A8%9F%E0%A8%BE%E0%A8%B2%E0%A8%B5%E0%A9%80-%E0%A8%A6%E0%A9%80%E0%A8%86%E0%A8%82-%E0%A8%A4%E0%A8%B8%E0%A8%B5/'),
    pending: 'Quotation pending: verify a specific line and its English translator; no translated wording is supplied from memory.'
  },
  'Marhi Da Deeva (Gurdial Singh)': {
    description: 'In a Malwa village, Jagseer is a landless laborer whose fragile hopes for security depend on the generosity of a better-off family. When land and social ties become contested, he faces the force of caste hierarchy, poverty, and village power. Gurdial Singh’s restrained novel gives its rural characters dignity and complexity, making the everyday pressures on the poor the center of the story.',
    context: 'The Punjabi title is also transliterated *Marhi Da Diva*; Sahitya Akademi gives the English title as *The Last Flicker* and identifies Malwai, the regional dialect, as part of the novel’s literary distinction. It was first published in 1964.',
    src: source('Sahitya Akademi, Meet the Author: Gurdial Singh', 'https://sahitya-akademi.gov.in/library/meettheauthor/gurdial_singh.pdf'),
    fact: 'The novel helped establish Singh as a major Punjabi novelist; Sahitya Akademi highlights his ability to depict rural scenes and characters with narrative restraint and compassion for the poor.',
    factSrc: source('Sahitya Akademi, Meet the Author: Gurdial Singh', 'https://sahitya-akademi.gov.in/library/meettheauthor/gurdial_singh.pdf'),
    pending: 'Quotation pending: the catalog does not identify the Punjabi text or Ajmer Rode’s English translation; confirm the edition and passage first.'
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

authors['Mahasweta Devi'] = {
  born: '1926, Dhaka, then British India; died 2016, Kolkata, India.',
  lifeNote: 'Mahasweta Devi grew up in a family of writers and artists, studied at Santiniketan, and became one of modern Bengali literature’s most politically engaged voices. Her fiction drew on archival research, oral histories, and observation of contemporary life. After visiting the impoverished Palamau region in 1965, she increasingly documented the dispossession of Adivasi communities; alongside novels and stories, she wrote journalism and helped marginalized people organize and pursue grievances.',
  funFacts: [
    { kind: 'historical research', text: 'Her first book, *Jhansir Rani* (1956), reconstructed the life of the nineteenth-century queen through archival research and collected local legends and songs.', source: source('Ramon Magsaysay Award Foundation, Mahasweta Devi', 'https://rmaward.asia/rmawardees/devi-mahasweta/') },
    { kind: 'literature and activism', text: 'She helped establish the Kheria-Shabar Welfare Society and used fiction, reporting, and public advocacy to address the exploitation of tribal communities.', source: source('Ramon Magsaysay Award Foundation, Mahasweta Devi', 'https://rmaward.asia/rmawardees/devi-mahasweta/') }
  ],
  factSources: [source('Ramon Magsaysay Award Foundation, Mahasweta Devi', 'https://rmaward.asia/rmawardees/devi-mahasweta/'), source('Sahitya Akademi, Mahasweta Devi memorial note', 'https://sahitya-akademi.gov.in/pdf/mahasweta_30-7-16.pdf')],
  influenceNote: 'Devi reshaped Bengali and Indian writing by bringing Adivasi lives, state and landlord violence, class, and women’s subordination into forceful historical fiction. Her literary work and direct activism were connected, but her fiction remains formally inventive rather than simply documentary.',
  signatureTerm: 'Bengali political fiction and Adivasi rights activism'
};
authors['Amrita Pritam'] = {
  born: '31 August 1919, Gujranwala, then British India (now Pakistan) · died 31 October 2005, New Delhi, India.',
  lifeNote: 'Amrita Pritam began publishing Punjabi poetry as a teenager and became a major poet, novelist, and short-story writer. Partition forced her to leave Lahore for Delhi; she later wrote in Hindi as well as Punjabi and worked with All India Radio. Her writing developed from early lyric poetry toward modernist, socially engaged work shaped by Partition, women’s experience, political change, and her own emotional life. She received the Sahitya Akademi Award in 1956, the Jnanpith Award in 1982, and the Akademi Fellowship in 2004.',
  funFacts: [
    { kind: 'first woman laureate', text: 'She was the first woman to receive the Sahitya Akademi Award, honored in 1956 for the Punjabi poetry collection *Sunehure*.', source: source('Sahitya Akademi, Amrita Pritam Fellowship profile', 'https://sahitya-akademi.gov.in/library/fellowship_pdf/Amrita-Pritam.pdf') },
    { kind: 'a poem shaped by Partition', text: 'Her poem addressed to the eighteenth-century poet Waris Shah became one of her best-known responses to Partition violence and the abduction and suffering of women.', source: source('Sahitya Akademi, Amrita Pritam Fellowship profile', 'https://sahitya-akademi.gov.in/library/fellowship_pdf/Amrita-Pritam.pdf') }
  ],
  factSources: [source('Sahitya Akademi, Amrita Pritam Fellowship profile', 'https://sahitya-akademi.gov.in/library/fellowship_pdf/Amrita-Pritam.pdf'), source('S. Chand Publishing, Amrita Pritam profile', 'https://www.schandpublishing.com/author-details/amrita-pritam')],
  influenceNote: 'Pritam broadened modern Punjabi writing through a sustained literary career across poetry, fiction, and autobiography. Her direct engagement with Partition and women’s lives helped make personal voice a means of confronting collective trauma and social constraints; she remains widely read in both India and Pakistan.',
  signatureTerm: 'Modern Punjabi poetry, Partition, and women’s experience'
};
authors['Shiv Kumar Batalvi'] = {
  born: '23 July 1936, Bara Pind Lohtian, then British India (now in Pakistan) · died 6 May 1973, Kiri Mangial, Punjab, India.',
  lifeNote: 'Shiv Kumar Batalvi was a Punjabi poet, singer, and playwright whose family moved to Batala during Partition. He studied at several colleges, worked as a revenue official and later in a bank, and became famous for singing his own poems at public recitals and on All India Radio. His brief career made longing, separation, and emotional intensity central to a distinctive lyric voice. He died at thirty-six; later accounts often mythologize his suffering, so that image should not eclipse the craft and ethical argument of his work.',
  funFacts: [
    { kind: 'folklore retold', text: 'His verse play *Loona* retells the Puran Bhagat legend from Loona’s perspective, recasting a familiar moral tale as a question about a woman’s constrained choices.', source: source('Punjab Lalit Kala Akademi, Shiv Kumar Batalvi exhibition and biography', 'https://punjablalitkalaakademi.com/%E0%A8%B6%E0%A8%BF%E0%A8%B5-%E0%A8%95%E0%A9%81%E0%A8%AE%E0%A8%BE%E0%A8%B0-%E0%A8%AC%E0%A8%9F%E0%A8%BE%E0%A8%B2%E0%A8%B5%E0%A9%80-%E0%A8%A6%E0%A9%80%E0%A8%86%E0%A8%82-%E0%A8%A4%E0%A8%B8%E0%A8%B5/') },
    { kind: 'poet and performer', text: 'Batalvi began composing and singing his own poems while studying in Qadian; live recitation and radio recordings helped his work reach audiences beyond print.', source: source('Punjab Lalit Kala Akademi, Shiv Kumar Batalvi exhibition and biography', 'https://punjablalitkalaakademi.com/%E0%A8%B6%E0%A8%BF%E0%A8%B5-%E0%A8%95%E0%A5%81%E0%A8%AE%E0%A4%BE%E0%A4%B0-%E0%A4%AC%E0%A4%9F%E0%A4%BE%E0%A4%B2%E0%A4%B5%E0%A5%80-%E0%A8%A6%E0%A9%80%E0%A8%86%E0%A8%82-%E0%A8%A4%E0%A8%B8%E0%A0%B5/') }
  ],
  factSources: [source('Punjab Lalit Kala Akademi, Shiv Kumar Batalvi exhibition and biography', 'https://punjablalitkalaakademi.com/%E0%A8%B6%E0%A8%BF%E0%A8%B5-%E0%A8%95%E0%A9%81%E0%A8%AE%E0%A8%BE%E0%A8%B0-%E0%A8%AC%E0%A8%9F%E0%A8%BE%E0%Aਲਵੀ-%E0%A8%A6%E0%Aੀ%E0%Aਆਂ-%E0%A8%A4%E0%A8%B8%E0%A8%B5/'), source('Sahitya Akademi, Awards list', 'https://www.sahitya-akademi.gov.in/awards/akademi%20samman_suchi.jsp')],
  influenceNote: 'Batalvi is a defining modern Punjabi lyric poet whose work lives both on the page and in performance. *Loona* remains significant for revisiting folk narrative through a woman’s perspective, while his songs and recitations carried Punjabi poetry to listeners across generations.',
  signatureTerm: 'Punjabi lyric poetry and sung recitation'
};
authors['Gurdial Singh'] = {
  born: '1933, Bhaini Fateh, Punjab, British India · died 2016, Bathinda, Punjab, India.',
  lifeNote: 'Gurdial Singh grew up in rural Punjab and worked first as a carpenter with his father before becoming a primary-school teacher in 1954. He published stories and then novels in Punjabi, often writing in the Malwai dialect of his region. Across fiction, essays, children’s books, drama, and translation, he brought rural characters and the poor into complex literary focus. His novel *Marhi Da Deeva* (1964) established him as a major novelist; he received the Sahitya Akademi Award for *Adh Chanani Raat* and the Jnanpith Award in 1999.',
  funFacts: [
    { kind: 'from teaching to fiction', text: 'After starting as a primary-school teacher, Singh developed a substantial career that included ten short-story collections, nine novels, books for children, plays, essays, and translation.', source: source('Sahitya Akademi, Meet the Author: Gurdial Singh', 'https://sahitya-akademi.gov.in/library/meettheauthor/gurdial_singh.pdf') },
    { kind: 'regional language, national reach', text: '*Marhi Da Deeva* was first published in 1964 in Malwai Punjabi, later translated as *The Last Flicker*, and adapted into an award-winning Punjabi film.', source: source('Sahitya Akademi, Meet the Author: Gurdial Singh', 'https://sahitya-akademi.gov.in/library/meettheauthor/gurdial_singh.pdf') }
  ],
  factSources: [source('Sahitya Akademi, Meet the Author: Gurdial Singh', 'https://sahitya-akademi.gov.in/library/meettheauthor/gurdial_singh.pdf')],
  influenceNote: 'Singh helped renew Punjabi fiction in the 1960s by writing with formal restraint about rural lives, social hierarchy, and poverty in a regional language often treated as peripheral. His characters’ dignity and moral complexity widened the social world represented in modern Indian fiction.',
  signatureTerm: 'Modern Punjabi rural fiction in Malwai'
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
