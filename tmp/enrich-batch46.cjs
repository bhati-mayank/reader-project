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
  'No Longer Human (Osamu Dazai)': {
    description: 'Yozo Oba tells his story through a series of notebooks, describing a childhood and adult life shaped by an intense fear of other people and a practiced talent for comic performance. The distance between the self he shows and the self he experiences gives the novel its stark emotional force, while its confessional form asks readers to consider how much of a life can be explained by its narrator. The Japanese title, *Ningen Shikkaku*, can suggest disqualification from being human; its English title is one established rendering rather than a neutral summary of the book’s meaning.',
    context: 'Published in 1948, *Ningen Shikkaku* is a fictional narrative presented as the notebooks of Yozo Oba, followed by an afterword. It is often read alongside Dazai’s autobiographical writing, but the narrator’s papers and life remain elements of the novel rather than a factual transcript of the author’s life.',
    src: source('New Directions, Osamu Dazai; History Omakase, Dazai Osamu', 'https://www.ndbooks.com/author/osamu-dazai/'),
    fact: 'Dazai completed the novel shortly before his death in 1948; it was published posthumously and became one of his most widely read works.',
    factSrc: source('New Directions, Osamu Dazai', 'https://www.ndbooks.com/author/osamu-dazai/'),
    pending: 'Quotation pending: multiple English translations exist, and the catalog does not specify an edition or translator.'
  },
  'The Setting Sun (Osamu Dazai)': {
    description: 'Kazuko, her mother, and her brother struggle to remake their lives after the war upends the social world of a once-privileged family. As familiar class markers lose their force, Kazuko begins to question what kinds of loyalty, love, and independence remain possible. Dazai gives the novel its title through an image of a declining order, but its attention stays with the people trying to decide how to live after that order has fallen. The phrase “people of the setting sun” entered Japanese usage after the novel’s 1947 publication.',
    context: 'Published in 1947, the novel follows a family from the former aristocracy during Japan’s postwar social transformation. The English translation by Donald Keene helped introduce Dazai to readers abroad; the expression “people of the setting sun” became a lasting phrase in Japanese.',
    src: source('New Directions, The Setting Sun; New Directions, Osamu Dazai', 'https://www.ndbooks.com/book/the-setting-sun-1/'),
    fact: 'The book’s Japanese title, *Shayō*, became a common expression for declining fortunes and the fading of the old social order.',
    factSrc: source('New Directions, Osamu Dazai', 'https://www.ndbooks.com/author/osamu-dazai/'),
    pending: 'Quotation pending: the catalog does not identify a translation; the New Directions edition uses Donald Keene’s translation.'
  },
  'The Woman in the Dunes (Kōbō Abe)': {
    description: 'An amateur entomologist misses the last bus after a day collecting insects and accepts a place to sleep in a village house at the bottom of a sand pit. By morning, leaving proves far more difficult than arriving, and the man discovers that the people around him expect him to help keep the encroaching dunes at bay. Abe turns this stark predicament into a novel of confinement, labor, and shifting identity, making the sand both a physical threat and an inescapable condition of daily life.',
    context: 'Published in Japanese in 1962, *Suna no Onna* became Abe’s best-known novel and was translated into English by E. Dale Saunders. Its desert setting is fictional; the book uses a suspense premise to probe how individuals respond to confinement and social obligation.',
    src: source('Penguin Random House, The Woman in the Dunes; Encyclopedia.com, Kōbō Abe', 'https://www.penguinrandomhouse.com/books/200/the-woman-in-the-dunes-by-kobo-abe/'),
    fact: 'Abe’s novel won the 1962 Yomiuri Prize for Literature and became the basis for Hiroshi Teshigahara’s internationally recognized film.',
    factSrc: source('Penguin Random House, Kōbō Abe; Penguin Random House, The Woman in the Dunes', 'https://www.penguinrandomhouse.com/authors/31/kobo-abe/'),
    pending: 'Quotation pending: verify the catalog’s English translation; E. Dale Saunders’s translation is one established edition.'
  },
  'The Face of Another (Kōbō Abe)': {
    description: 'After an accident leaves him severely disfigured, a scientist begins designing a lifelike mask and wonders whether a new face can restore his access to other people. The experiment draws him into questions of anonymity, intimacy, and responsibility: if others respond to a surface, what does the wearer owe them? Abe frames the novel as a series of written reports and reflections, giving its speculative premise the cool, unsettling feel of a case study that steadily implicates its narrator.',
    context: 'First published in Japanese in 1964 as *Tanin no Kao*, the novel is narrated by a scientist who constructs a mask after losing his face in a laboratory accident. Its English translation by E. Dale Saunders was published in 1966; editions may differ in their introductory material and pagination.',
    src: source('Penguin, The Face of Another; Rakuten Kobo, The Face of Another', 'https://www.penguin.co.uk/books/57524/the-face-of-another-by-abe-kobo/9780141966434'),
    fact: 'Abe also adapted the novel as a screenplay for Hiroshi Teshigahara’s 1966 film, extending its questions about identity and the face into cinema.',
    factSrc: source('Penguin, The Face of Another; Encyclopedia.com, Kōbō Abe', 'https://www.penguin.co.uk/books/57524/the-face-of-another-by-abe-kobo/9780141966434'),
    pending: 'Quotation pending: confirm which English version the catalog represents; the novel has been translated and republished in multiple editions.'
  },
  'A Personal Matter (Kenzaburō Ōe)': {
    description: 'Bird, a young intellectual frustrated by his stalled ambitions, faces a crisis when his wife gives birth to a child with a severe brain injury. His first impulse is to escape the responsibility before him, and the novel follows the moral and emotional conflict that makes that choice impossible to treat as abstract. Ōe draws on his own experience as a father, but the protagonist and events are fictional; the book’s blunt title contrasts a private family emergency with the public and political questions that run through Ōe’s work.',
    context: 'Published in 1964, the novel is widely understood as fiction shaped by Ōe’s response to the birth of his son Hikari in 1963. The protagonist Bird is not a direct portrait or documentary account; the book transforms personal experience into an ethical and political crisis.',
    src: source('Grove Atlantic, A Personal Matter; Associated Press, Kenzaburō Ōe obituary', 'https://groveatlantic.com/book/a-personal-matter/'),
    fact: 'Ōe’s son Hikari became a composer; the family’s life with him influenced a number of the author’s later novels and essays.',
    factSrc: source('Associated Press, Kenzaburō Ōe obituary', 'https://apnews.com/article/cc9a1cec252d4b1688a27b1565e6289a'),
    pending: 'Quotation pending: the catalog does not specify an English edition or translation; verify any line against a named edition.'
  },
  'The Silent Cry (Kenzaburō Ōe)': {
    description: 'Two brothers return to their ancestral village on Shikoku, where the younger one becomes fascinated by an uprising from the family’s past and a new confrontation threatens the community’s present. The older brother, Mitsusaburō, tries to understand both the village’s history and his own strained family life, while the novel lets old and new rebellions echo without making them identical. Its Japanese title, *Man’en gannen no futtobōru*, means “The Football Game of the First Year of Man’en,” pointing to the historical episode that becomes a charged memory for the brothers.',
    context: 'Published in Japanese in 1967, the novel follows brothers Mitsusaburō and Takashi as they return to their remote Shikoku village. Its Japanese title refers to a historical peasant uprising in 1860, while the English title emphasizes the collective unrest that reverberates across generations.',
    src: source('Serpent’s Tail, The Silent Cry; Grove Atlantic, The Silent Cry', 'https://serpentstail.com/work/the-silent-cry/'),
    fact: 'The novel’s Japanese title references a real 1860 uprising in the village’s history; Ōe uses the memory of revolt to connect local history to postwar politics and family conflict.',
    factSrc: source('Grove Atlantic, The Silent Cry', 'https://groveatlantic.com/book/the-silent-cry/'),
    pending: 'Quotation pending: the English translation is by John Bester in the Serpent’s Tail edition; the catalog does not identify edition or page.'
  },
  'Silence (Shūsaku Endō)': {
    description: 'In 1640, the Jesuit priest Sebastião Rodrigues travels to Japan to investigate reports that his mentor has renounced Christianity. The Tokugawa government is persecuting Christians, and the hidden communities Rodrigues encounters force him to confront the cost of holding fast to belief when others suffer for it. Endō’s novel is historical fiction rather than a record of a single missionary’s life; its central question is what faith and compassion mean under coercion, especially in a culture where Christianity is a minority tradition.',
    context: 'Published in Japanese in 1966 as *Chinmoku*, the novel is set during the persecution of Christians in seventeenth-century Japan. Endō’s historical fiction draws on records of the Jesuit mission and the hidden Christian communities; the English translation is by William Johnston.',
    src: source('Pushkin Press, Silence; Japan Tourism Agency, Endō Shūsaku Literary Museum', 'https://pushkinpress.com/book/silence/'),
    fact: 'The novel won the 1966 Tanizaki Prize and later inspired stage, screen, and opera adaptations, including Martin Scorsese’s 2016 film.',
    factSrc: source('Macmillan, Silence; Japan Tourism Agency, Endō Shūsaku Literary Museum', 'https://us.macmillan.com/books/9781250082244/silence/'),
    pending: 'Quotation pending: the catalog does not identify the English translation; William Johnston’s translation is one established edition.'
  },
  'The Samurai (Shūsaku Endō)': {
    description: 'In 1613, low-ranking samurai Hasekura Rokuemon joins a diplomatic mission that carries Japanese envoys across the Pacific and onward to Europe. The journey is meant to open trade and diplomatic ties, but the travelers enter foreign courts at a moment when Japan’s rulers are tightening restrictions on Christianity. Endō places Hasekura’s practical obligations beside the missionaries’ hopes, using a real embassy as the frame for a novel about cultural encounter, faith, and the distance between a mission’s promises and its outcomes.',
    context: 'Published in 1980 as *Samurai*, the novel fictionalizes the 1613 Keichō Embassy led by Hasekura Rokuemon to New Spain and Europe. The New Directions English edition is translated by Van C. Gessel; it blends documented history with invented scenes and characters.',
    src: source('New Directions, The Samurai; Pushkin Press, The Samurai', 'https://www.ndbooks.com/book/the-samurai/'),
    fact: 'The historical Hasekura mission crossed the Pacific and traveled to Europe; Endō reshapes the expedition as a literary encounter between Japanese political aims and Christian hopes.',
    factSrc: source('New Directions, The Samurai', 'https://www.ndbooks.com/book/the-samurai/'),
    pending: 'Quotation pending: identify the catalog’s translation; the New Directions edition credits Van C. Gessel.'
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
authors['Osamu Dazai'] = {
  born: 'Born 19 June 1909 in Kanagi, Aomori Prefecture, Japan · died 13 June 1948 in Tokyo.',
  lifeNote: 'Osamu Dazai, born Shūji Tsushima, came from a wealthy landowning family in northern Japan and became one of the most influential postwar Japanese writers. After studying French literature at Tokyo Imperial University without graduating, he developed an intensely personal narrative voice that could shift between comic self-mockery and bleak confession. *The Setting Sun* and *No Longer Human* emerged from the social dislocation of postwar Japan, but their narrators are literary creations rather than transparent stand-ins for the author. Dazai’s own life included repeated mental-health crises and suicide attempts; he died in 1948, shortly after completing *No Longer Human*.',
  funFacts: [
    { kind: 'A name adopted for his literary career', text: 'Dazai was born Shūji Tsushima; he began publishing under the pen name Osamu Dazai in 1933.', source: source('New Directions, Osamu Dazai; History Omakase, Dazai Osamu', 'https://www.ndbooks.com/author/osamu-dazai/') },
    { kind: 'A postwar phrase with a life beyond the book', text: 'The phrase “people of the setting sun” became a lasting expression in Japanese after the 1947 publication of Dazai’s novel.', source: source('New Directions, The Setting Sun', 'https://www.ndbooks.com/book/the-setting-sun-1/') },
    { kind: 'A literary legacy larger than autobiography', text: 'His confessional style draws on personal crisis, but the narrators in *The Setting Sun* and *No Longer Human* are crafted characters whose stories should not be treated as direct biography.', source: source('New Directions, Osamu Dazai', 'https://www.ndbooks.com/author/osamu-dazai/') }
  ],
  factSources: [source('New Directions, Osamu Dazai', 'https://www.ndbooks.com/author/osamu-dazai/'), source('New Directions, The Setting Sun', 'https://www.ndbooks.com/book/the-setting-sun-1/')],
  influenceNote: 'Dazai remains one of the most widely read Japanese writers of the postwar period. His unstable, self-questioning narrators gave lasting form to experiences of shame, social dislocation, and the effort to perform normality, while his work is still debated for its gender politics and autobiographical aura.',
  signatureTerm: { term: 'Confessional narration', summary: 'A first-person voice that invites readers into intimate disclosures while leaving its reliability and performance in question.', text: 'Dazai’s narrators speak as if they are confessing, but their wit and self-dramatization make readers ask what the confession is hiding or trying to achieve.' }
};
authors['Kōbō Abe'] = {
  born: 'Born 7 March 1924 in Tokyo, Japan · died 22 January 1993 in Tokyo.',
  lifeNote: 'Kōbō Abe, born Kimifusa Abe, was a novelist, playwright, and theater director whose fiction often places ordinary people inside strange, rule-bound worlds. He grew up in Mukden (now Shenyang) in Japanese-controlled Manchuria, studied medicine at Tokyo Imperial University, and chose writing over medical practice. After the war he became part of avant-garde literary circles and helped develop experimental theater. Novels such as *The Woman in the Dunes* and *The Face of Another* use suspense, surrealism, and speculative premises to examine identity, isolation, and the pressures of modern social life. His long collaboration with filmmaker Hiroshi Teshigahara brought several of his works to international cinema.',
  funFacts: [
    { kind: 'A medical degree without a medical career', text: 'Abe graduated from Tokyo Imperial University’s medical faculty but did not establish a medical practice, choosing instead to pursue writing and the arts.', source: source('Penguin Random House, Kōbō Abe', 'https://www.penguinrandomhouse.com/authors/31/kobo-abe/') },
    { kind: 'A childhood in Manchuria', text: 'Abe spent much of his youth in Mukden, Manchuria, then under Japanese control; the experience of displacement and unstable belonging recurs in his fiction.', source: source('University of Guelph, Kobo Abe: History of Northeast China', 'https://www.manchurialiteratureculture.uoguelph.ca/manchukuo-writers/abe-kobo-%E5%AE%89%E9%83%A8%E5%85%AC%E6%88%BF/') },
    { kind: 'Novelist and theater maker', text: 'Alongside fiction, Abe wrote plays and directed experimental theater, extending his interest in alienation and constructed identity into live performance.', source: source('Penguin Random House, Kōbō Abe', 'https://www.penguinrandomhouse.com/authors/31/kobo-abe/') }
  ],
  factSources: [source('Penguin Random House, Kōbō Abe', 'https://www.penguinrandomhouse.com/authors/31/kobo-abe/'), source('University of Guelph, Kobo Abe: History of Northeast China', 'https://www.manchurialiteratureculture.uoguelph.ca/manchukuo-writers/abe-kobo-%E5%AE%89%E9%83%A8%E5%85%AC%E6%88%BF/')],
  influenceNote: 'Abe is one of the most internationally influential Japanese postwar writers, admired for fiction that turns social alienation into surreal, speculative situations. His work crosses novels, theater, and film, and continues to shape global readings of identity, bureaucracy, and the unstable boundary between self and society.',
  signatureTerm: { term: 'Existential estrangement', summary: 'A sense that familiar institutions, places, or identities no longer provide a secure account of who a person is.', text: 'Abe’s characters often wake inside a reality that has become both absurd and rigorously organized, leaving them to test what remains of the self.' }
};
authors['Kenzaburō Ōe'] = {
  born: 'Born 31 January 1935 in Ōse, Ehime Prefecture, Japan · died 3 March 2023 in Tokyo.',
  lifeNote: 'Kenzaburō Ōe was a Japanese novelist and essayist whose fiction joins postwar history, myth, and political argument. Raised in a mountain village on Shikoku, he studied French literature at the University of Tokyo and began publishing while still a student. His writing confronted the memory of war, nuclear catastrophe, nationalism, and the responsibility of intellectuals. The birth of his son Hikari in 1963, with a serious brain injury, became a turning point in Ōe’s life and informed works such as *A Personal Matter*, though its protagonist and events are fictional. Ōe received the 1994 Nobel Prize in Literature and was also an outspoken advocate for peace and nuclear disarmament.',
  funFacts: [
    { kind: 'A son whose music became part of the family story', text: 'Ōe’s son Hikari, born with a cranial deformity and intellectual disability, became a composer; the experience influenced several of Ōe’s major works.', source: source('Associated Press, Kenzaburō Ōe obituary', 'https://apnews.com/article/cc9a1cec252d4b1688a27b1565e6289a') },
    { kind: 'The Nobel Prize recognized myth and contemporary life', text: 'The Swedish Academy praised Ōe’s fiction for creating an imagined world where life and myth condense into a disconcerting picture of the human condition.', source: source('Nobel Prize, Kenzaburō Ōe', 'https://www.nobelprize.org/prizes/literature/1994/summary/') },
    { kind: 'A public voice against nuclear power', text: 'Alongside fiction, Ōe campaigned for peace and nuclear disarmament, including speaking against Japan’s restart of nuclear reactors after the Fukushima disaster.', source: source('Associated Press, Kenzaburō Ōe obituary', 'https://apnews.com/article/cc9a1cec252d4b1688a27b1565e6289a') }
  ],
  factSources: [source('Nobel Prize, Kenzaburō Ōe', 'https://www.nobelprize.org/prizes/literature/1994/summary/'), source('Associated Press, Kenzaburō Ōe obituary', 'https://apnews.com/article/cc9a1cec252d4b1688a27b1565e6289a')],
  influenceNote: 'Ōe is a major postwar Japanese writer whose formally challenging fiction links individual crises to national history and political responsibility. His Nobel-recognized work remains influential in discussions of war memory, disability, family, democracy, and the role of literature in public life.',
  signatureTerm: { term: 'Life and myth', summary: 'A narrative method that lets private experience echo through collective history, inherited stories, and political memory.', text: 'Ōe’s characters confront immediate personal crises that open onto the unsettled histories and myths through which their communities understand themselves.' }
};
authors['Shūsaku Endō'] = {
  born: 'Born 27 March 1923 in Tokyo, Japan · died 29 September 1996 in Tokyo.',
  lifeNote: 'Shūsaku Endō was a Japanese novelist whose Catholic faith gave him a distinctive perspective on religious belief, cultural belonging, and moral failure. He was baptized as a child after his parents divorced and his mother raised him in Kobe. Endō studied French literature at Keio University and later spent several years studying in France, where he encountered Catholic authors and European literary traditions. His fiction repeatedly asks how a Western religion takes root in Japanese history and experience. *Silence* became his best-known novel, while *The Samurai* uses a seventeenth-century diplomatic mission to explore the uneven encounter between Japan and Europe. Endō received major Japanese literary honors and is widely regarded as one of the leading postwar novelists.',
  funFacts: [
    { kind: 'A childhood conversion and lifelong question', text: 'Endō was baptized Catholic as a child, and his fiction repeatedly explores the tension between a faith inherited from his mother and the cultural life of Japan.', source: source('Pushkin Press, Shūsaku Endō; Japan Tourism Agency, Endō Shūsaku Literary Museum', 'https://pushkinpress.com/our-authors/shusaku-endo/') },
    { kind: 'One of the first postwar Japanese students in France', text: 'Endō studied French literature at Keio University and continued his studies in France after the Second World War, reading Catholic writers whose influence entered his fiction.', source: source('Japan Tourism Agency, Endō Shūsaku Literary Museum; Macmillan, Silence reading guide', 'https://www.mlit.go.jp/tagengo-db/en/R2-00470.html') },
    { kind: 'Awarded the Akutagawa Prize', text: 'Endō received the Akutagawa Prize for his early fiction and later won the Tanizaki and Yomiuri literary prizes, becoming an established voice in postwar Japan.', source: source('Pushkin Press, Shūsaku Endō', 'https://pushkinpress.com/our-authors/shusaku-endo/') }
  ],
  factSources: [source('Pushkin Press, Shūsaku Endō', 'https://pushkinpress.com/our-authors/shusaku-endo/'), source('Japan Tourism Agency, Endō Shūsaku Literary Museum', 'https://www.mlit.go.jp/tagengo-db/en/R2-00470.html')],
  influenceNote: 'Endō is one of Japan’s most important postwar novelists and a central writer on Christian belief outside a predominantly Christian society. His fiction gives religious doubt a historical and cultural setting, making questions of compassion, silence, and belonging legible beyond the Catholic tradition.',
  signatureTerm: { term: 'Inculturated faith', summary: 'A religious belief reconsidered as it enters a culture with different histories, practices, and assumptions.', text: 'Endō’s fiction tests whether faith can be expressed in Japanese lives without simply importing the language and authority of Europe.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
