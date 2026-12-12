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
  'Tirukkural (Thiruvalluvar)': {
    description: 'This compact work of Tamil couplets considers how to live well in the household, in public life, and in love. Its first sections address virtue and the use of wealth, including conduct, learning, government, friendship, and work; the final section shifts into a dramatic sequence of lovers’ voices. The poems are brief enough to invite memorization but open enough to support centuries of commentary and translation.',
    context: 'The *Tirukkural* contains 1,330 couplets arranged in 133 chapters and three books conventionally named Virtue, Wealth, and Love. It is traditionally attributed to Thiruvalluvar, but the author’s historical identity and the text’s date remain uncertain; biographical legends should not be treated as documented fact.',
    src: source('Central Institute of Classical Tamil, Thirukkural Payilvom; Terra Scripta, Tirukkuṟaḷ', 'https://kts.cict.in/static/syllabus/KTS5-Thirukkural-Payilvom-en.pdf#page=7'),
    fact: 'The third section uses a sequence of dramatic love poems rather than continuing the aphoristic voice of the earlier ethical and political books.',
    factSrc: source('Central Institute of Classical Tamil, Thirukkural Payilvom', 'https://kts.cict.in/static/syllabus/KTS5-Thirukkural-Payilvom-en.pdf#page=7'),
    pending: 'Quotation pending: the translation and numbering vary across editions; identify a specific edition before quoting.'
  },
  'Silappatikaram (Ilango Adigal)': {
    description: 'The epic follows Kannagi and Kovalan from their life as a married couple in the Chola port city of Puhar through a journey to Madurai and the Chera realm. Their story brings love, loss, trade, royal justice, music, and the power of a woman’s testimony into one wide narrative. The anklet of the title links private grief to public judgment, while the poem’s movement across Tamil regions gives it an expansive cultural geography.',
    context: 'The title is often translated “The Tale of an Anklet.” Tamil tradition attributes the epic to Ilango Adigal, sometimes described as a Jain ascetic prince; scholars have questioned whether this biographical account is historical, so the attribution is recorded as traditional rather than certain.',
    src: source('University of Delhi, Indian Classical Literature lecture; South Asianist, study of the authorship tradition', 'https://shivaji.du.ac.in/sPanel/uploads/econtent/9247917240c2764b1d22f4c5c5c9aa61.pdf#page=15'),
    fact: 'The epic’s three major sections move through Puhar, Madurai, and the Chera kingdom, linking the Chola, Pandya, and Chera worlds.',
    factSrc: source('CBSE, Knowledge Traditions & Practices of India', 'https://cbseacademic.nic.in/web_material/Circulars/2012/68_KTPI/Module_3_1.pdf#page=42'),
    pending: 'Quotation pending: identify the edition and English translator; classical verse and prose renderings vary.'
  },
  'Ponniyin Selvan (Kalki Krishnamurthy)': {
    description: 'Set in the tenth-century Chola kingdom, the novel opens amid a succession crisis and follows the restless messenger Vallavaraiyan Vandiyatevan as he carries a message through a world of court alliances, rumors, and competing claims to power. Along the way he encounters princes, a politically astute princess, and figures whose loyalties are difficult to read. Kalki combines historical research with adventure, humor, romance, and a lively sense of travel across the Tamil landscape.',
    context: 'The Tamil title means “Ponni’s Son,” a name associated with the Chola prince Arulmozhi Varman. The five-part novel was serialized in Kalki’s magazine from 1950 to 1954; English translations and adaptations divide the installments differently, so catalog quotations require a named edition.',
    src: source('Penguin Random House India, Ponniyin Selvan 1: First Flood; Journal of Comparative Literature and Aesthetics', 'https://www.penguin.co.in/book/fresh-flood/'),
    fact: 'The serial’s weekly publication ran for nearly four years and made the Chola succession story a major event in Tamil popular reading culture.',
    factSrc: source('Hindustan Times, Ponniyin Selvan serial history; Penguin Random House India', 'https://www.hindustantimes.com/art-and-culture/tamil-literary-novel-by-kalki-krishnamurthy-to-be-staged/story-EHMUw0PxiN79cfQGQ5K3XN.html'),
    pending: 'Quotation pending: the catalog does not identify which volume, abridgment, or English translation it represents.'
  },
  'Selected Short Stories (Pudhumaipithan)': {
    description: 'Pudhumaipithan’s stories turn an unsparing eye on the social habits and moral assumptions of modern Tamil life. Across changing settings and characters, he uses satire, irony, and formal experiment to challenge sentimentality and inherited convention, often giving narrative attention to people whom respectable society prefers to ignore. Since contents differ by anthology, this note describes the author’s short fiction rather than claiming a fixed selection.',
    context: 'Pudhumaipithan (the pen name of C. Viruthachalam) wrote in close association with the journal *Manikodi*, a key forum in the emergence of modern Tamil short fiction. Editors have made different choices about which stories and translations belong in English selections.',
    src: source('Sahapedia, Pudumaippithan; E. Sa. Viswanathan, “Puthumaippiththan: His Contribution to Modern Tamil Literature”', 'https://www.sahapedia.org/pudumaippithan-0'),
    fact: 'His short fiction helped establish the modern Tamil short story and influenced how later writers used irony, realism, and nontraditional subjects.',
    factSrc: source('Sahapedia, Pudumaippithan; Journal of South Asian Studies, “An Aesthetics of Isolation”', 'https://www.tandfonline.com/doi/abs/10.1080/00856401.2020.1799138'),
    pending: 'Quotation pending: identify the anthology, story, translator, and edition before quoting.'
  },
  'One Part Woman (Perumal Murugan)': {
    description: 'Kali and Ponna love one another, but years without a child expose their marriage to relentless pressure from relatives and neighbors. As advice turns into public scrutiny, the couple must confront a religious festival custom that others present as a possible answer to their private grief. Murugan stays close to their contrasting fears and hopes, showing how caste, community, and gendered expectations can intrude into a marriage that began on its own terms.',
    context: 'The Tamil title *Mādhorubāgan* invokes Ardhanareeswara, the form of Shiva united with Parvati as one half of a whole. The English title *One Part Woman* is by translator Aniruddhan Vasudevan. The novel’s public controversy, authorial withdrawal announcement, and 2016 Madras High Court ruling are documented events; claims about the local custom are presented in the novel as fiction grounded in researched traditions, not as a claim about every community.',
    src: source('Pushkin Press, One Part Woman; Madras High Court judgment in Perumal Murugan case', 'https://pushkinpress.com/book/one-part-woman/'),
    fact: 'The Madras High Court’s 2016 judgment protected the novel and author’s right to publish, rejecting demands to suppress or withdraw the work.',
    factSrc: source('Madras High Court judgment, Perumal Murugan case', 'https://indianculturalforum.in/wp-content/uploads/2018/10/Perumal_Murugan_Ju_2922046a.pdf#page=60'),
    pending: 'Quotation pending: confirm the Aniruddhan Vasudevan translation and catalog edition.'
  },
  'Pyre (Perumal Murugan)': {
    description: 'Newly married Saroja and Kumaresan leave the town where they met and travel to his rural home, hoping to begin a quiet life together. The welcome they receive is clouded by suspicion and hostility toward Saroja, whose background differs from what the village expects of Kumaresan’s wife. Murugan traces the pressure of caste through ordinary encounters and domestic decisions, keeping the couple’s vulnerability at the center of a tense, unsparing story.',
    context: 'The English translation of Murugan’s Tamil novel *Pookkuzhi* is titled *Pyre* and was translated by Aniruddhan Vasudevan. Publisher descriptions frame it as a novel about love and caste-based intolerance; English wording should be attributed to this translation rather than treated as a direct rendering of the Tamil title.',
    src: source('Grove Atlantic, Pyre; Penguin Random House India, Pyre', 'https://groveatlantic.com/book/pyre/'),
    fact: 'The book was longlisted for the National Book Award for Translated Literature in its English translation.',
    factSrc: source('Pushkin Press, Perumal Murugan author profile', 'https://pushkinpress.com/our-authors/perumal-murugan/'),
    pending: 'Quotation pending: verify the text in Aniruddhan Vasudevan’s translation and the catalog edition.'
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
authors['Thiruvalluvar'] = {
  born: 'Historical dates and birthplace are unknown; traditional biographies are not securely documented.',
  lifeNote: 'The *Tirukkural* is traditionally attributed to Thiruvalluvar, but the author’s historical name and life remain uncertain and the text’s date is debated. The work itself is more firmly documented than the biography later tradition built around its author. It is a concise Tamil ethical classic whose three books address virtue, wealth, and love.',
  funFacts: [
    { kind: 'authorship', text: 'The name Thiruvalluvar is associated with the Kural through later tradition; the poet’s personal identity cannot be established from reliable early biographical evidence.', source: source('Terra Scripta, Tirukkuṟaḷ', 'https://terrascripta.com/en/works/thirukkural') },
    { kind: 'literary form', text: 'The 1,330 couplets are arranged in 133 chapters, each containing ten couplets.', source: source('Central Institute of Classical Tamil, Thirukkural Payilvom', 'https://kts.cict.in/static/syllabus/KTS5-Thirukkural-Payilvom-en.pdf#page=7') }
  ],
  factSources: [source('Central Institute of Classical Tamil, Thirukkural Payilvom', 'https://kts.cict.in/static/syllabus/KTS5-Thirukkural-Payilvom-en.pdf#page=7'), source('Terra Scripta, Tirukkuṟaḷ', 'https://terrascripta.com/en/works/thirukkural')],
  influenceNote: 'The *Tirukkural* is among the most influential works in Tamil literature and ethics, read and translated across languages and religious traditions. Its couplets continue to shape public and personal reflection on virtue, governance, labor, friendship, and love.',
  signatureTerm: 'Tamil ethical couplets'
};
authors['Ilango Adigal'] = {
  born: 'Unknown; the traditional identification as a Chera prince and Jain ascetic is not historically established.',
  lifeNote: 'Ilango Adigal is the name traditionally attached to the Tamil epic *Silappatikaram*. The account that he was a younger Chera prince who became a Jain ascetic comes from the work’s later prefatory tradition and has been questioned by scholars. No secure biographical record establishes the author’s identity or life.',
  funFacts: [
    { kind: 'attribution', text: 'Some scholars treat Ilango Adigal as a possible pseudonym or literary figure rather than a securely identifiable historical author.', source: source('South Asianist, “Cilappatikāram and its authorship tradition”', 'https://www.southasianist.ed.ac.uk/southasianist/article/download/2843/3903/10194#page=12') },
    { kind: 'literary legacy', text: '*Silappatikaram* is one of the foundational Tamil epics and centers the figure of Kannagi, whose story shaped later literary and devotional traditions.', source: source('CBSE, Knowledge Traditions & Practices of India', 'https://cbseacademic.nic.in/web_material/Circulars/2012/68_KTPI/Module_3_1.pdf#page=42') }
  ],
  factSources: [source('South Asianist, “Cilappatikāram and its authorship tradition”', 'https://www.southasianist.ed.ac.uk/southasianist/article/download/2843/3903/10194#page=12'), source('CBSE, Knowledge Traditions & Practices of India', 'https://cbseacademic.nic.in/web_material/Circulars/2012/68_KTPI/Module_3_1.pdf#page=42')],
  influenceNote: 'The epic traditionally attributed to Ilango Adigal is a major work of Tamil literature, combining narrative poetry, music, regional geography, and reflections on justice. Its central figure Kannagi remains an enduring presence in South Indian literary and cultural memory.',
  signatureTerm: 'Tamil epic poetry'
};
authors['Kalki Krishnamurthy'] = {
  born: '9 September 1899, Puthamangalam, then Thanjavur district, Madras Presidency, British India',
  died: '5 December 1954, Madras, India',
  lifeNote: 'Ramasamy Krishnamurthy joined the Non-Cooperation Movement and became a journalist, editor, critic, and fiction writer in Tamil. He worked for newspapers and magazines, helped establish the weekly *Kalki*, and wrote historical novels that brought dynastic history to a broad popular readership. His work in journalism and activism sat alongside satire, short fiction, travel writing, and music criticism.',
  funFacts: [
    { kind: 'publishing', text: 'His historical novel *Ponniyin Selvan* was serialized in the magazine *Kalki* from 1950 to 1954.', source: source('Hindustan Times, Ponniyin Selvan serial history; Journal of Comparative Literature and Aesthetics', 'https://www.hindustantimes.com/art-and-culture/tamil-literary-novel-by-kalki-krishnamurthy-to-be-staged/story-EHMUw0PxiN79cfQGQ5K3XN.html') },
    { kind: 'public life', text: 'He was also an independence activist and political journalist, not only a writer of historical fiction.', source: source('ThePrint, Kalki profile', 'https://theprint.in/theprint-profile/kalki-rebel-tamil-literary-giant-who-quit-school-to-join-non-cooperation-movement/557529/') }
  ],
  factSources: [source('ThePrint, Kalki profile', 'https://theprint.in/theprint-profile/kalki-rebel-tamil-literary-giant-who-quit-school-to-join-non-cooperation-movement/557529/'), source('Journal of Comparative Literature and Aesthetics', 'https://jcla.in/wp-content/uploads/2024/09/JCLA-47.4_Winter-2024_Catherine-Shilpa-Merin-Simi-Raj.pdf#page=1')],
  influenceNote: 'Kalki helped popularize the Tamil historical novel and made serialized fiction a major part of modern Tamil reading culture. His work combines research into regional history with accessible adventure, political imagination, humor, and memorable characters.',
  signatureTerm: 'Tamil historical fiction and serial writing'
};
authors['Pudhumaipithan'] = {
  born: '25 April 1906, Tiruppadiripuliyur, South Arcot district, Madras Presidency, British India',
  died: '5 May 1948, Thiruvananthapuram, India',
  lifeNote: 'C. Viruthachalam, known by the pen name Pudhumaipithan, completed a degree at Tirunelveli Hindu College and worked as a journalist. His close association with *Manikodi* marked the most productive period of his short-fiction career. He also wrote essays, plays, poems, and translations, and died of tuberculosis at age 42.',
  funFacts: [
    { kind: 'early writing', text: 'His stories began appearing in print in the early 1930s, and he became closely associated with the *Manikodi* group from 1934.', source: source('Pudhumaipithan Tamil Literary Archive, author biography', 'https://pudhumaipithan.in/author/') },
    { kind: 'translation', text: 'Alongside original fiction, he translated dozens of short stories from Western and Eastern writers into Tamil.', source: source('E. Sa. Viswanathan, “Puthumaippiththan: His Contribution to Modern Tamil Literature”', 'https://tamilnation.org/literature/modernwriters/puthumaipithan/') }
  ],
  factSources: [source('Pudhumaipithan Tamil Literary Archive, author biography', 'https://pudhumaipithan.in/author/'), source('Sahapedia, Pudumaippithan', 'https://www.sahapedia.org/pudumaippithan-0')],
  influenceNote: 'Pudhumaipithan is a pivotal modern Tamil short-story writer. His irreverent realism and formal experimentation expanded the subjects and voices available to Tamil fiction, and his stories continue to prompt debate about caste, gender, religion, and social convention.',
  signatureTerm: 'Modern Tamil short fiction'
};
authors['Perumal Murugan'] = {
  born: '1966, Tiruchengode, Tamil Nadu, India',
  lifeNote: 'A Tamil novelist, poet, and scholar, Murugan taught Tamil literature and writes with detailed knowledge of Kongu region landscapes, speech, labor, and caste relations. In 2015, after protests and threats around *Madhorubhagan* (*One Part Woman*), he announced that “the writer” was dead and said he would stop writing. The Madras High Court ruled in 2016 against suppressing the novel and affirmed his right to publish; the public controversy and his return to writing are documented events.',
  funFacts: [
    { kind: 'literary life', text: 'He has written novels, short stories, essays, and poetry, and his books have been translated into numerous languages.', source: source('Pushkin Press, Perumal Murugan author profile', 'https://pushkinpress.com/our-authors/perumal-murugan/') },
    { kind: 'free expression', text: 'In 2016, the Madras High Court rejected the petitions seeking action against Murugan and the publisher over *One Part Woman*.', source: source('Madras High Court judgment, Perumal Murugan case', 'https://indianculturalforum.in/wp-content/uploads/2018/10/Perumal_Murugan_Ju_2922046a.pdf#page=60') }
  ],
  factSources: [source('Pushkin Press, Perumal Murugan author profile', 'https://pushkinpress.com/our-authors/perumal-murugan/'), source('Madras High Court judgment, Perumal Murugan case', 'https://indianculturalforum.in/wp-content/uploads/2018/10/Perumal_Murugan_Ju_2922046a.pdf#page=60')],
  influenceNote: 'Murugan is a major contemporary Tamil writer whose fiction brings regional language and rural social worlds into close focus. His work explores caste, gender, land, family, and religious life, and the legal history of *One Part Woman* has become an important case in debates over literary freedom in India.',
  signatureTerm: 'Contemporary Tamil social fiction'
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 5 author profiles.`);
