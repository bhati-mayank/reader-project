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
  'Malegalalli Madumagalu (Kuvempu)': {
    description: 'Set in the Malnad hills of the late nineteenth century, this interconnected novel follows several couples and families across a landscape of rain, forests, farms, and village paths. Their hopes for love and marriage meet the demands of a feudal social order and economic change. Rather than making one romance the whole story, Kuvempu creates a broad, many-voiced portrait of the region and the people who live within it.',
    context: 'The Kannada title is translated as *Bride in the Hills* in Vanamala Viswanatha’s 2024 Penguin edition and previously as *The Bride in the Rainy Mountains*. The novel was published in 1967 and gathers interlinked village stories into a large-scale social panorama.',
    src: source('Bangalore International Centre, Kuvempu Turns 120; The Hindu, Penguin translation announcement', 'https://bangaloreinternationalcentre.org/audio/343-kuvempu-turns-120/'),
    fact: 'The new English translation identifies several interwoven relationships across caste and class, including young couples from Dalit, migrant-labor, and land-owning communities.',
    factSrc: source('Bangalore International Centre, Kuvempu Turns 120', 'https://bangaloreinternationalcentre.org/audio/343-kuvempu-turns-120/'),
    pending: 'Quotation pending: identify whether the catalog represents the Kannada text or one of the differing English translations.'
  },
  'Samskara (U. R. Ananthamurthy)': {
    description: 'When Naranappa, a Brahmin who has rejected the rules of his community, dies, the settlement faces a question its customs cannot answer easily: who will perform his last rites? Praneshacharya, the learned religious leader, must make a decision that tests both his authority and the beliefs he has lived by. Ananthamurthy’s short novel turns a ritual crisis into a searching examination of caste, desire, compassion, and the limits of orthodoxy.',
    context: 'The Kannada word *saṃskāra* can mean a rite, refinement, or formative impression. A. K. Ramanujan’s English edition is subtitled *A Rite for a Dead Man*. First published in 1965, the novel became a landmark of the Kannada Navya modernist movement.',
    src: source('Penguin Random House, Samskara; Aleph Book Company, U. R. Ananthamurthy profile', 'https://www.penguinrandomhouse.com/books/539753/samskara-by-ur-ananthamurthy-translated-from-the-kannada-by-a-k-ramanujan/'),
    fact: 'The story’s central dispute is about the proper funeral rite for a dead Brahmin whose life has placed him outside his community’s norms.',
    factSrc: source('Penguin Random House, Samskara', 'https://www.penguinrandomhouse.com/books/539753/samskara-by-ur-ananthamurthy-translated-from-the-kannada-by-a-k-ramanujan/'),
    pending: 'Quotation pending: confirm that the catalog uses A. K. Ramanujan’s English translation before quoting.'
  },
  'Tughlaq (Girish Karnad)': {
    description: 'Karnad’s play turns the reign of Muhammad bin Tughlaq into a political drama about a ruler whose ideals and ambitions collide with the realities of governing. Court debates, popular unrest, and abrupt policy shifts reveal how a vision of rational reform can be undermined by mistrust and the exercise of power. Written in the 1960s, the historical setting also gave Karnad a way to examine the hopes and disillusionment of post-independence India.',
    context: 'Written in Kannada and later translated into English by Karnad, *Tughlaq* was first staged in the 1960s. Scholars describe it as historical fiction that draws on the contested record of the fourteenth-century ruler; Karnad cautioned against reducing it to a direct one-to-one allegory of contemporary politics.',
    src: source('Cambridge University Press, Aparna Dharwadker on Tughlaq; INFLIBNET, Recreating the Past', 'https://www.cambridge.org/core/journals/pmla/article/abs/historical-fictions-and-postcolonial-representation-reading-girish-karnads-tughlaq/03910CF2D471B74B70FBA19765226FB8'),
    fact: 'Karnad’s historical play uses Muhammad bin Tughlaq’s reign as a lens on political idealism and failure, while preserving the distance and complexity of the historical setting.',
    factSrc: source('Cambridge University Press, Historical Fictions and Postcolonial Representation', 'https://www.cambridge.org/core/journals/pmla/article/abs/historical-fictions-and-postcolonial-representation-reading-girish-karnads-tughlaq/03910CF2D471B74B70FBA19765226FB8'),
    pending: 'Quotation pending: identify the English edition and confirm Karnad’s translation wording.'
  },
  'Hayavadana (Girish Karnad)': {
    description: 'Padmini loves two close friends, the reflective Devadatta and the athletic Kapila, whose contrasting qualities make desire and identity difficult to separate. A supernatural exchange of heads forces the characters to ask whether a person is defined by the mind, the body, or the relationships between them. Around this central story, Karnad introduces Hayavadana, a figure with a horse’s head who longs to become fully human, and uses folk-theatre devices to make questions of wholeness playful and unsettling.',
    context: 'The Kannada title means “horse-face.” Karnad drew on the Sanskrit story collection *Kathasaritsagara* and Thomas Mann’s novella *The Transposed Heads*, reshaping both through Indian folk theatre and a frame story. The play was written in Kannada and later translated into English by Karnad.',
    src: source('University of Calicut, Hayavadana study guide; Corpus Dramaticum, Girish Karnad', 'https://sde.uoc.ac.in/sites/default/files/sde_videos/eng2c08.pdf#page=94'),
    fact: 'The play sets a story about exchanged heads inside a folk-theatre frame that includes a narrator, music, and the horse-headed title character.',
    factSrc: source('University of Calicut, Hayavadana study guide', 'https://sde.uoc.ac.in/sites/default/files/sde_videos/eng2c08.pdf#page=94'),
    pending: 'Quotation pending: verify the wording in the catalog’s English edition or named translation.'
  },
  'Mookajjiya Kanasugalu (Shivarama Karanth)': {
    description: 'In a coastal Karnataka village, the elderly Mookajji talks with her younger relative Subbaraya, a history student who brings her artifacts and questions about the past. Her unusual visions lead them into conversations about how culture began, what people believe, and how institutions shape everyday life. Karanth makes the novel a meeting between inherited memory and a questioning modern mind, with Mookajji’s blunt reflections testing the boundaries of religion, custom, and social respectability.',
    context: 'The title is commonly translated as *Visions of Mookajji* or *Grandmother Mooka’s Dreams*. The novel received major national recognition for Karanth and explores the life of an elderly woman whose insight is often dismissed by those around her.',
    src: source('P. Sheshadri, Mookajjiya Kanasugalu synopsis; Bangalore International Centre, Growing Up Karanth', 'https://www.psheshadri.com/wp-content/uploads/2019/04/Mookajjiya_Synopsis.pdf#page=1'),
    fact: 'Subbaraya’s conversations with Mookajji use objects, stories, and remembered experience to question received explanations of religion and cultural history.',
    factSrc: source('P. Sheshadri, Mookajjiya Kanasugalu synopsis', 'https://www.psheshadri.com/wp-content/uploads/2019/04/Mookajjiya_Synopsis.pdf#page=1'),
    pending: 'Quotation pending: identify the Kannada edition or English translator used in the catalog.'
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
authors['Kuvempu'] = {
  born: '29 December 1904, Hirekodige, Karnataka, India',
  died: '11 November 1994, Mysore, Karnataka, India',
  lifeNote: 'Kuppali Venkatappa Puttappa, known as Kuvempu, studied in Mysore and became a professor of Kannada literature at the University of Mysore, eventually serving as its vice-chancellor. A poet, novelist, dramatist, essayist, and translator, he helped shape modern Kannada letters. His literary vision joined regional life with an expansive humanism and a sustained concern for equality and freedom.',
  funFacts: [
    { kind: 'career', text: 'His published work spans more than seventy-five books, including poetry, plays, essays, fiction, children’s literature, translation, and autobiography.', source: source('Penguin Random House India, Kuvempu author profile', 'https://www.penguin.co.in/book_author/kuvempu/') },
    { kind: 'recognition', text: 'He was the first Kannada writer to receive the Jnanpith Award, for his poetic epic *Ramayana Darshanam*.', source: source('Penguin Random House India, Kuvempu author profile', 'https://www.penguin.co.in/book_author/kuvempu/') }
  ],
  factSources: [source('Penguin Random House India, Kuvempu author profile', 'https://www.penguin.co.in/book_author/kuvempu/'), source('Bangalore International Centre, Kuvempu Turns 120', 'https://bangaloreinternationalcentre.org/audio/343-kuvempu-turns-120/')],
  influenceNote: 'Kuvempu transformed modern Kannada literature across genres and helped make Kannada identity and literary life central to twentieth-century Karnataka. His novels combine regional speech and landscape with social questions, while his poetry and epics rework Indian traditions through modern ideals.',
  signatureTerm: 'Kannada Navodaya literature and humanism'
};
authors['U. R. Ananthamurthy'] = {
  born: '21 December 1932, Melige, Shivamogga district, Karnataka, India',
  died: '22 August 2014, Bengaluru, Karnataka, India',
  lifeNote: 'Udupi Rajagopalacharya Ananthamurthy was a Kannada writer, teacher, critic, and public intellectual. He grew up in rural Karnataka, studied English literature in Mysore and Birmingham, and later taught at the University of Mysore and abroad. His fiction and essays questioned caste, religious orthodoxy, modernity, and the writer’s public responsibility; he became a leading figure of the Kannada Navya movement.',
  funFacts: [
    { kind: 'literary career', text: '*Samskara* was his debut novel and became a landmark of modernist Kannada literature.', source: source('Aleph Book Company, U. R. Ananthamurthy author profile', 'https://www.alephbookcompany.com/authors/u-r-ananthamurthy/') },
    { kind: 'recognition', text: 'He received the Jnanpith Award in 1994 and was nominated for the Man Booker International Prize in 2013.', source: source('Aleph Book Company, U. R. Ananthamurthy author profile', 'https://www.alephbookcompany.com/authors/u-r-ananthamurthy/') }
  ],
  factSources: [source('Aleph Book Company, U. R. Ananthamurthy author profile', 'https://www.alephbookcompany.com/authors/u-r-ananthamurthy/'), source('Literaturforum Indien, U. R. Ananthamurthy', 'https://www.literaturforum-indien.de/en/autoren/ur-ananthamurthy.html')],
  influenceNote: 'Ananthamurthy helped define Kannada Navya modernism through psychologically and ethically complex fiction. His writing brought debates about caste, tradition, religion, and modern social life into Indian literature and public conversation.',
  signatureTerm: 'Kannada Navya modernism'
};
authors['Girish Karnad'] = {
  born: '19 May 1938, Matheran, Bombay Presidency, British India',
  died: '10 June 2019, Bengaluru, Karnataka, India',
  lifeNote: 'Karnad studied mathematics and statistics before receiving a Rhodes Scholarship to study philosophy, politics, and economics at Oxford. He began writing plays in Kannada and became one of modern India’s leading playwrights, reworking history, myth, and folk narrative to address political and social questions. He also worked as an actor, film director, and arts administrator.',
  funFacts: [
    { kind: 'career', text: 'After returning from Oxford, he worked at Oxford University Press in Chennai before leaving in 1970 to write full time.', source: source('Archives of Contemporary India, Ashoka University, Girish Karnad Papers', 'https://archives.ashoka.edu.in/paper_details/59') },
    { kind: 'theatre', text: 'His plays drew on history, mythology, and folk performance to build a modern Kannada theatre with national reach.', source: source('Archives of Contemporary India, Ashoka University, Girish Karnad Papers', 'https://archives.ashoka.edu.in/paper_details/59') }
  ],
  factSources: [source('Archives of Contemporary India, Ashoka University, Girish Karnad Papers', 'https://archives.ashoka.edu.in/paper_details/59'), source('Cambridge University Press, Historical Fictions and Postcolonial Representation', 'https://www.cambridge.org/core/journals/pmla/article/abs/historical-fictions-and-postcolonial-representation-reading-girish-karnads-tughlaq/03910CF2D471B74B70FBA19765226FB8')],
  influenceNote: 'Karnad is a central figure in modern Indian theatre. By reshaping regional histories and myths as contemporary drama, he created plays that speak to questions of power, secularism, gender, and identity across languages and generations.',
  signatureTerm: 'Modern Indian theatre from Kannada'
};
authors['Shivarama Karanth'] = {
  born: '10 October 1902, Kota, South Canara district, Madras Presidency, British India',
  died: '9 December 1997, Saligrama, Karnataka, India',
  lifeNote: 'Kota Shivarama Karanth was a novelist, playwright, journalist, publisher, filmmaker, and environmental campaigner. He wrote across an unusually wide range of subjects and forms, and worked to renew Yakshagana for modern audiences. His fiction often combined regional social observation with scientific curiosity and questions about how tradition, belief, and human behavior change over time.',
  funFacts: [
    { kind: 'range', text: 'He wrote novels and plays, produced encyclopedic works in Kannada, made films, and campaigned on environmental and political issues.', source: source('Bangalore International Centre, Growing Up Karanth; Down To Earth, The Grand Old Man of Kannada', 'https://bangaloreinternationalcentre.org/event/growing-up-karanth/') },
    { kind: 'recognition', text: 'His novel *Mookajjiya Kanasugalu* received the Jnanpith Award.', source: source('Bangalore International Centre, Growing Up Karanth', 'https://bangaloreinternationalcentre.org/event/growing-up-karanth/') }
  ],
  factSources: [source('Bangalore International Centre, Growing Up Karanth', 'https://bangaloreinternationalcentre.org/event/growing-up-karanth/'), source('Down To Earth, The Grand Old Man of Kannada', 'https://www.downtoearth.org.in/environment/the-grand-old-man-of-kannada-31531')],
  influenceNote: 'Karanth was a major figure in modern Kannada culture whose work crossed literature, theatre, cinema, journalism, science writing, and environmental activism. His fiction made space for critical examination of social custom and the changing relationship between rural communities and modernity.',
  signatureTerm: 'Kannada letters, Yakshagana, and public activism'
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
