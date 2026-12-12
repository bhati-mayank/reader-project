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
  'The Pillow Book (Sei Shōnagon)': {
    description: 'Sei Shōnagon records the pleasures, irritations, seasonal changes, conversations, and small acts of social performance that fill the world of a Heian court. The book moves freely between sharp lists, reflective essays, anecdotes, and memories of serving Empress Teishi, revealing both the writer’s wit and the rules of the culture she observed. Its title is the conventional English rendering of *Makura no sōshi*; the work is not a continuous diary, and surviving editions arrange and divide its sections differently.',
    context: 'Composed around the turn of the eleventh century, *Makura no sōshi* is a varied collection of prose pieces by Sei Shōnagon, who served Empress Teishi. Scholars describe its sections as a mixture of lists, essays, and diary-like recollections; section order and counts vary among manuscript traditions and modern editions.',
    src: source('Cambridge History of Japanese Literature, The Pillow Book; Columbia University Press edition', 'https://www.cambridge.org/core/books/abs/cambridge-history-of-japanese-literature/thepillow-bookof-sei-shonagon/CC0F63282A234D8968FDD685E2C93C3B'),
    fact: 'The work’s roughly three hundred discrete sections span several prose modes; the familiar modern division into numbered sections reflects editorial choices rather than a novel-like continuous structure.',
    factSrc: source('Cambridge History of Japanese Literature, The Pillow Book', 'https://www.cambridge.org/core/books/abs/cambridge-history-of-japanese-literature/thepillow-bookof-sei-shonagon/CC0F63282A234D8968FDD685E2C93C3B'),
    pending: 'Quotation pending: English versions differ substantially, and the catalog does not specify a translator or section numbering.'
  },
  'The Narrow Road to the Deep North (Matsuo Bashō)': {
    description: 'Bashō and his companion Sora set out from Edo on a long journey through northeastern Japan, visiting places already charged with poetry, history, and legend. The book braids travel prose with haiku, allowing remembered literature and the changing landscape to meet in brief scenes of arrival, weather, parting, and attention. Its Japanese title, *Oku no hosomichi*, is rendered in English in several ways, including *The Narrow Road to the Deep North* and *The Narrow Road to the Interior*; it is a crafted literary travelogue, not a day-by-day transcript of the trip.',
    context: 'Bashō traveled with his disciple Sora in 1689 and revised *Oku no hosomichi* over several years; the work was published posthumously in 1702. Comparison with Sora’s surviving diary shows that Bashō shaped and embellished the itinerary for literary effect. English titles and translations vary.',
    src: source('Japan Search, Oku no hosomichi; Academy of American Poets, Matsuo Bashō', 'https://jpsearch.go.jp/en/gallery/ndl-W7Yk4M2a1VUdoAD'),
    fact: 'The 1689 journey covered approximately 2,400 kilometers over about 150 days; Bashō continued revising the travelogue until 1694, and it appeared after his death.',
    factSrc: source('Japan Search, Oku no hosomichi (National Diet Library collection)', 'https://jpsearch.go.jp/en/gallery/ndl-W7Yk4M2a1VUdoAD'),
    pending: 'Quotation pending: translations use different English titles and renderings of the haiku; identify the catalog edition and translator first.'
  },
  'Kokoro (Natsume Sōseki)': {
    description: 'A young narrator forms a friendship with an older man he calls Sensei, whose reserve makes their conversations feel charged with something left unsaid. The novel gradually shifts from the narrator’s account of meeting Sensei to the older man’s own explanation of the past, using their relationship to examine loneliness, guilt, loyalty, and the changing moral world of Meiji Japan. *Kokoro* can mean “heart,” “mind,” or inner feeling; the title resists a single English equivalent and points toward the novel’s concern with interior life.',
    context: 'First serialized in 1914, *Kokoro* is one of Sōseki’s late novels. Its three-part structure moves from the narrator’s encounters with Sensei to a long letter in which Sensei recounts his past; the title’s range of meanings includes heart, mind, and spirit.',
    src: source('Natsume Sōseki Memorial Museum, Works; National Diet Library of Japan, Natsume Sōseki', 'https://soseki-museum.jp/eng/soseki-natsume/work-introduction/'),
    fact: 'Sōseki designed the cover of the 1914 book edition himself; the novel first appeared in installments in the Asahi newspapers.',
    factSrc: source('Natsume Sōseki Memorial Museum, Works', 'https://soseki-museum.jp/eng/soseki-natsume/work-introduction/'),
    pending: 'Quotation pending: identify the English translation before quoting; the novel’s key title and address terms are translated in different ways.'
  },
  'I Am a Cat (Natsume Sōseki)': {
    description: 'A nameless cat observes the household of an ineffectual schoolteacher and the teacher’s circle of talkative acquaintances. From the cat’s lofty, comic vantage, Sōseki turns everyday visits and intellectual debates into a satire of status, self-importance, and Japan’s rapid encounter with Western ideas in the Meiji era. The original title, *Wagahai wa neko de aru*, uses a conspicuously grand first-person pronoun for the cat, giving the narrator’s self-importance a joke before the story even begins.',
    context: 'Sōseki’s first novel appeared in installments from 1905 to 1906. Its narrator is an unnamed cat living with schoolteacher Kushami and commenting on the human world around him; the comic voice and social satire helped establish Sōseki as a novelist.',
    src: source('National Diet Library of Japan, Natsume Sōseki; Natsume Sōseki Memorial Museum, Works', 'https://www.ndl.go.jp/portrait/e/datas/307'),
    fact: 'The work began as a short piece before Sōseki expanded it into a serial novel; the cat’s grand first-person voice is built from an unusually formal Japanese pronoun.',
    factSrc: source('Natsume Sōseki Memorial Museum, Works', 'https://soseki-museum.jp/eng/soseki-natsume/work-introduction/'),
    pending: 'Quotation pending: the catalog does not specify an English translation; the narrator’s distinctive pronoun and comic register vary sharply across versions.'
  },
  'Sanshirō (Natsume Sōseki)': {
    description: 'Ogawa Sanshirō leaves rural Kyushu for Tokyo Imperial University, where new friendships and attractions expose him to a social world he does not yet know how to read. His passage through the city is less a straightforward triumph of education than an apprenticeship in ambiguity, as the novel watches a young man measure inherited expectations against modern urban life. The title simply names its protagonist, while the book’s close attention to his perceptions makes the city itself feel like part of his education.',
    context: 'Published in 1908, *Sanshirō* follows a young man who moves from Kumamoto to Tokyo to study at the Imperial University. It is the first of three novels often grouped as Sōseki’s “trilogy of the individual,” alongside *And Then* and *The Gate*.',
    src: source('Natsume Sōseki Memorial Museum, Works; National Diet Library of Japan, Natsume Sōseki', 'https://soseki-museum.jp/eng/soseki-natsume/work-introduction/'),
    fact: 'Sōseki uses Sanshirō’s move to Tokyo to register Japan’s changing social world after the Russo-Japanese War through the eyes of a provincial student.',
    factSrc: source('Natsume Sōseki Memorial Museum, Works', 'https://soseki-museum.jp/eng/soseki-natsume/work-introduction/'),
    pending: 'Quotation pending: the catalog does not specify a translation; confirm an edition before quoting dialogue or title wording.'
  },
  'Rashōmon and Other Stories (Ryūnosuke Akutagawa)': {
    description: 'The stories in English collections under this title draw on older Japanese and Chinese tales while placing their characters in moments of moral uncertainty, vanity, fear, and self-preservation. The famous story “Rashōmon” follows a servant confronting a choice amid famine and social collapse; “In a Grove,” also included in some collections, presents a crime through conflicting testimony. The contents vary by edition, and Kurosawa’s film *Rashomon* draws chiefly on “In a Grove,” while borrowing its title and some frame material from “Rashōmon.”',
    context: '“Rashōmon” and “In a Grove” are distinct Akutagawa stories. Akira Kurosawa’s film combines material from both, but its conflicting accounts of a crime come primarily from “In a Grove.” Collection contents and translations vary; Takashi Kojima’s edition is one established English selection.',
    src: source('W. W. Norton, Rashomon and Other Stories; New Directions, Ryūnosuke Akutagawa', 'https://wwnorton.co.uk/books/9780871401731-rashomon-and-other-stories'),
    fact: 'The international phrase “Rashomon effect” comes from the film, which draws its conflicting witness accounts from Akutagawa’s separate story “In a Grove,” not from “Rashōmon” alone.',
    factSrc: source('W. W. Norton, Rashomon and Other Stories', 'https://wwnorton.co.uk/books/9780871401731-rashomon-and-other-stories'),
    pending: 'Quotation pending: the catalog does not identify which stories or translation the collection contains; verify a specific edition before quoting.'
  },
  'Kappa (Ryūnosuke Akutagawa)': {
    description: 'A patient in an asylum claims that he fell into the world of the kappa, water creatures whose society turns familiar human institutions inside out. As he observes their laws, work, art, family customs, and arguments, their strangeness starts to resemble a satirical mirror of modern Japan. The title names the folkloric beings at the center of the fantasy, while the narrator’s uncertain status leaves the reader asking whether the absurdity belongs to their world, his, or both.',
    context: 'Published in 1927, *Kappa* is a satirical novella narrated by a psychiatric patient who claims to have visited a society of kappa. The New Directions edition is translated from Japanese by Lisa Hofmann-Kuroda and Allison Markin Powell.',
    src: source('New Directions, Kappa', 'https://www.ndbooks.com/book/kappa/'),
    fact: 'Akutagawa’s final work published in his lifetime, *Kappa* uses a fantastical society to satirize contemporary institutions and social norms.',
    factSrc: source('New Directions, Kappa; New Directions, Ryūnosuke Akutagawa', 'https://www.ndbooks.com/book/kappa/'),
    pending: 'Quotation pending: the New Directions edition names Lisa Hofmann-Kuroda and Allison Markin Powell as translators, but the catalog does not identify an edition or page.'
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
authors['Sei Shōnagon'] = {
  born: 'Dates uncertain; probably born around 966 and active at the Heian imperial court around the turn of the eleventh century.',
  lifeNote: 'Known by the court title Sei Shōnagon rather than a personal name securely preserved in the record, she served Empress Teishi in the late tenth and early eleventh centuries. The biographical evidence is sparse, but her surviving prose makes her one of the most vivid observers of Heian court life. *The Pillow Book* records aesthetic judgments, seasonal impressions, anecdotes, lists, poetry, and scenes from the empress’s circle. Its quick shifts in tone and attention to social performance have made it a touchstone of classical Japanese prose, while its editorial history cautions against treating it as a diary arranged exactly as the author left it.',
  funFacts: [
    { kind: 'A pen name built from court titles', text: '“Sei” is commonly associated with her family name Kiyohara, while “Shōnagon” is a court office title; the writer’s personal name is not securely known.', source: source('Poetry Foundation, Sei Shōnagon; EBSCO, Sei Shōnagon biography', 'https://www.poetryfoundation.org/poets/sei-shonagon') },
    { kind: 'A collection with several prose modes', text: '*The Pillow Book* combines lists, essays, anecdotes, and diary-like recollections rather than following one continuous narrative form.', source: source('Cambridge History of Japanese Literature, The Pillow Book', 'https://www.cambridge.org/core/books/abs/cambridge-history-of-japanese-literature/thepillow-bookof-sei-shonagon/CC0F63282A234D8968FDD685E2C93C3B') },
    { kind: 'Court writing as cultural evidence', text: 'Her observations are a major source for historians studying the material culture, manners, and literary life of the Heian court, though they are a writer’s shaped perspective rather than a neutral record.', source: source('Poetry Foundation, Sei Shōnagon', 'https://www.poetryfoundation.org/poets/sei-shonagon') }
  ],
  factSources: [source('Poetry Foundation, Sei Shōnagon', 'https://www.poetryfoundation.org/poets/sei-shonagon'), source('Cambridge History of Japanese Literature, The Pillow Book', 'https://www.cambridge.org/core/books/abs/cambridge-history-of-japanese-literature/thepillow-bookof-sei-shonagon/CC0F63282A234D8968FDD685E2C93C3B')],
  influenceNote: 'Sei Shōnagon is a foundational writer in Japanese prose and a major voice in world literature. Her alert, personal style turns everyday details and social judgments into literary subjects, and her book remains essential both as art and as a situated record of court culture.',
  signatureTerm: { term: 'Zuihitsu', summary: 'An essayistic form that follows the writer’s observations, associations, lists, and memories.', text: 'The Pillow Book’s shifts between categories and scenes make personal attention itself the organizing principle of the text.' }
};
authors['Matsuo Bashō'] = {
  born: 'Born in 1644 in Iga Province, Japan · died 28 November 1694 in Osaka.',
  lifeNote: 'Matsuo Bashō was the leading haikai poet of the Edo period and one of the writers who established haiku as a major literary art. Born into a family of samurai descent in Iga, he studied linked-verse poetry before moving to Edo, where he gained students and recognition. He eventually left city life for travel and teaching, drawing on Buddhist practice, classical poetry, landscape, and encounters along the road. *Oku no hosomichi* combines travel prose with haiku and was revised over several years after his 1689 journey; its literary shaping of travel became as influential as the poems themselves.',
  funFacts: [
    { kind: 'A poet formed by linked verse', text: 'Bashō began with renga, a collaborative linked-verse form; his own work helped establish a more serious literary status for haikai and haiku.', source: source('Academy of American Poets, Matsuo Bashō', 'https://poets.org/poet/matsuo-basho') },
    { kind: 'A long journey carefully rewritten', text: 'His 1689 journey covered roughly 2,400 kilometers, but he revised the account for years and shaped some details for literary balance.', source: source('Japan Search, Oku no hosomichi', 'https://jpsearch.go.jp/en/gallery/ndl-W7Yk4M2a1VUdoAD') },
    { kind: 'The name Bashō came from a banana plant', text: 'The name Bashō refers to the banana plant near his Edo retreat, Bashō-an; the plant became part of how he imagined his life as a poet outside the bustle of the city.', source: source('Koto City Basho Museum, Haiku Master Matsuo Basho', 'https://www.basho-bp.jp/en/') }
  ],
  factSources: [source('Academy of American Poets, Matsuo Bashō', 'https://poets.org/poet/matsuo-basho'), source('Japan Search, Oku no hosomichi', 'https://jpsearch.go.jp/en/gallery/ndl-W7Yk4M2a1VUdoAD')],
  influenceNote: 'Bashō transformed haiku and haibun into influential literary forms whose precision, seasonal attention, and openness to transience shaped Japanese poetry and global understandings of short-form verse. His travel writings continue to influence poets, travelers, and translators.',
  signatureTerm: { term: 'Haibun', summary: 'A hybrid form that places brief prose passages alongside haiku.', text: 'In Bashō’s travel writing, prose carries place, memory, and encounter, while each haiku concentrates a moment that the surrounding narrative cannot fully explain.' }
};
authors['Natsume Sōseki'] = {
  born: 'Born 9 February 1867 in Edo (now Tokyo), Japan · died 9 December 1916 in Tokyo.',
  lifeNote: 'Natsume Sōseki, born Natsume Kinnosuke, was a novelist and scholar of English literature who became one of the defining writers of modern Japan. After studying English at the Imperial University, he taught in provincial schools and spent 1900–1903 in London on a government scholarship. He later taught at Tokyo Imperial University, then left academic life to write for the Asahi Shimbun. His novels range from the comic social satire of *I Am a Cat* to the psychological and ethical inquiry of *Kokoro*, tracing how modern intellectuals navigated a rapidly changing society. Sōseki’s image appeared on Japan’s 1,000-yen banknote from 1984 to 2004.',
  funFacts: [
    { kind: 'A government-funded student in London', text: 'Sōseki was sent to London by Japan’s Ministry of Education to study English literature; the experience sharpened his thinking about modernity and cultural translation.', source: source('National Diet Library of Japan, Natsume Sōseki', 'https://www.ndl.go.jp/portrait/e/datas/307') },
    { kind: 'From professor to newspaper novelist', text: 'After teaching at Tokyo Imperial University, Sōseki accepted a contract with the Asahi Shimbun in 1907 and became a full-time writer.', source: source('National Diet Library of Japan, Natsume Sōseki', 'https://www.ndl.go.jp/portrait/e/datas/307') },
    { kind: 'A canonical writer on the 1,000-yen note', text: 'Sōseki’s portrait appeared on the 1,000-yen banknote for two decades, from 1984 until the design changed in 2004.', source: source('Tohoku University Library, About Natsume Sōseki', 'https://www.library.tohoku.ac.jp/en/collections/soseki/about.html') }
  ],
  factSources: [source('National Diet Library of Japan, Natsume Sōseki', 'https://www.ndl.go.jp/portrait/e/datas/307'), source('Natsume Sōseki Memorial Museum, Life', 'https://soseki-museum.jp/eng/soseki-natsume/sosekis-life/')],
  influenceNote: 'Sōseki is widely regarded as one of the central novelists of modern Japanese literature. His work links comic observation and psychological subtlety to the upheaval of the Meiji and Taishō periods, and his writing continues to shape how Japanese modernity is represented in fiction.',
  signatureTerm: { term: 'Modern individual', summary: 'A person negotiating private desire, social obligation, and a rapidly changing public world.', text: 'Sōseki’s characters often discover that modernization changes not only institutions but also the language people use to understand themselves.' }
};
authors['Ryūnosuke Akutagawa'] = {
  born: 'Born 1 March 1892 in Tokyo, Japan · died 24 July 1927 in Tokyo.',
  lifeNote: 'Ryūnosuke Akutagawa was a short-story writer whose concise, unsettling fiction became central to modern Japanese literature. He studied English literature at Tokyo Imperial University and began publishing stories while still a student, often reworking classical Japanese or Chinese source material through modern psychological and social concerns. “Rashōmon” and “In a Grove” are distinct stories, though Akira Kurosawa combined material from both for his film *Rashomon*. Akutagawa wrote more than a hundred stories before his suicide at age thirty-five; Japan’s Akutagawa Prize, founded in 1935, honors new literary fiction in his name.',
  funFacts: [
    { kind: 'A literary prize named in his honor', text: 'The Akutagawa Prize was established in 1935 by his friend and fellow writer Kikuchi Kan to recognize new serious fiction.', source: source('New Directions, Ryūnosuke Akutagawa', 'https://www.ndbooks.com/author/ryunosuke-akutagawa/') },
    { kind: 'A modern writer who reused older tales', text: 'Akutagawa frequently adapted classical Japanese and Chinese materials, reshaping inherited stories to explore modern moral uncertainty and social life.', source: source('Nippon.com, Japanese Literature 1912–50', 'https://www.nippon.com/en/articles/-/12813') },
    { kind: 'Two stories behind one famous film title', text: 'Kurosawa’s *Rashomon* draws its conflicting testimony chiefly from “In a Grove,” while “Rashōmon” supplied the film’s title and some frame material.', source: source('W. W. Norton, Rashomon and Other Stories', 'https://wwnorton.co.uk/books/9780871401731-rashomon-and-other-stories') }
  ],
  factSources: [source('New Directions, Ryūnosuke Akutagawa', 'https://www.ndbooks.com/author/ryunosuke-akutagawa/'), source('W. W. Norton, Rashomon and Other Stories', 'https://wwnorton.co.uk/books/9780871401731-rashomon-and-other-stories')],
  influenceNote: 'Akutagawa helped establish the modern Japanese short story as a form for psychological precision, historical reimagining, and ethical ambiguity. His work remains widely read in Japan and internationally, and its adaptations have made his questions about truth and perspective part of global cultural vocabulary.',
  signatureTerm: { term: 'Historical reimagining', summary: 'A modern retelling that uses a past story or setting to test present-day ideas about character and morality.', text: 'Akutagawa makes inherited tales unstable and contemporary, revealing how moral judgment shifts with the teller, the audience, and the pressures of survival.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
