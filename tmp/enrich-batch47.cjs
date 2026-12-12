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
  'The Wind-Up Bird Chronicle (Haruki Murakami)': {
    description: 'When Toru Okada’s wife, Kumiko, disappears, his search begins with their missing cat and opens onto a stranger Tokyo beneath the ordinary city. A well, a cluster of unnerving encounters, and stories of Japan’s wartime campaign in Manchuria gradually pull Toru into questions about marriage, violence, and the parts of history that remain buried. Murakami blends domestic mystery with surreal episodes, letting the investigation widen without resolving its mysteries into a single explanation.',
    context: 'First published in Japanese in three installments from 1994 to 1995, *Nejimaki-dori Kuronikuru* was translated by Jay Rubin for the English-language edition. The novel connects Toru’s present-day search to the history of Japan’s campaign in Manchuria during World War II; those historical passages sit alongside, rather than explain away, the book’s surreal elements.',
    src: source('Wake County Public Libraries catalog record; Penguin Random House, The Wind-Up Bird Chronicle', 'https://catalog.wake.gov/Record/246408'),
    fact: 'The English edition was a finalist for the 1999 IMPAC Dublin Literary Award and selected as a 1998 ALA Notable Adult Book.',
    factSrc: source('Penguin Random House, The Wind-Up Bird Chronicle', 'https://www.penguinrandomhouse.com/books/118727/the-wind-up-bird-chronicle-by-haruki-murakami/'),
    pending: 'Quotation pending: the commonly available English edition is translated by Jay Rubin, but the catalog does not specify its edition or page.'
  },
  'Kafka on the Shore (Haruki Murakami)': {
    description: 'Fifteen-year-old Kafka Tamura runs away from home, while elderly Nakata sets out on a journey of his own; the novel follows their separate paths as they move toward an inexplicable connection. Cats that speak, fish falling from the sky, and other impossible events enter the story without displacing its grounded concerns with loneliness, memory, and the search for a self. Murakami keeps the links between the two strands suggestive, inviting readers to make their own way through its layered, dreamlike structure.',
    context: 'Published in Japanese in 2002 and translated into English by Philip Gabriel, *Umibe no Kafuka* follows two alternating storylines, one centered on runaway teenager Kafka Tamura and the other on Nakata, an older man whose unusual abilities shape his journey. The English translation won the 2006 PEN/Book-of-the-Month Club Translation Prize.',
    src: source('Penguin Random House, Kafka on the Shore; Fundación Princesa de Asturias, Haruki Murakami', 'https://www.penguinrandomhouse.com/books/118718/kafka-on-the-shore-by-haruki-murakami/9781400044818/'),
    fact: 'The English-language translation by Philip Gabriel received the 2006 PEN/Book-of-the-Month Club Translation Prize.',
    factSrc: source('PEN America, Translation Prize archive', 'https://pen.org/literary-awards/'),
    pending: 'Quotation pending: the Penguin Random House edition credits Philip Gabriel; verify any line against the specified English edition and page.'
  },
  'The Memory Police (Yōko Ogawa)': {
    description: 'On an unnamed island, objects disappear one by one, and most residents lose not only the things themselves but the ability to remember what they meant. A novelist learns that her editor can still recall what has vanished; when the Memory Police threaten him, she hides him beneath her floorboards and tries to preserve the past through her writing. Ogawa’s spare dystopia makes the quiet rituals of forgetting feel intimate as well as political, tracing how surveillance and loss reshape ordinary life.',
    context: 'Ogawa’s Japanese novel *Hisoyaka na Kesshō* was first published in 1994; Stephen Snyder translated the English edition, published in 2019. The novel was shortlisted for the 2020 International Booker Prize and was a finalist for the 2019 National Book Award for Translated Literature. The English title foregrounds the coercive institution at the story’s center, while the Japanese title is commonly rendered as “Secret Crystallization.”',
    src: source('National Book Foundation, The Memory Police; The Booker Prizes, The Memory Police', 'https://www.nationalbook.org/books/the-memory-police/'),
    fact: 'The book’s English translation by Stephen Snyder reached the shortlist of the 2020 International Booker Prize and the finalist list for the 2019 National Book Award for Translated Literature.',
    factSrc: source('The Booker Prizes, The Memory Police; National Book Foundation, The Memory Police', 'https://thebookerprizes.com/the-booker-library/books/the-memory-police'),
    pending: 'Quotation pending: the 2019 English translation is by Stephen Snyder; confirm the catalog’s edition and page before quoting.'
  },
  'The Housekeeper and the Professor (Yōko Ogawa)': {
    description: 'A housekeeper is assigned to care for a retired mathematics professor whose short-term memory lasts only eighty minutes. He welcomes her by asking for her shoe size and birthday, then writes these facts on notes pinned to his suit; when her young son joins their routine, numbers become a shared language for a small, unconventional family. Ogawa turns mathematical ideas into acts of attention and care, making the novel’s central bond feel both precise and tender.',
    context: 'First published in Japanese in 2003, the novel’s title *Hakase no Aishita Sūshiki* is more literally rendered “The Equation the Professor Loved”; the English title foregrounds the housekeeper and professor’s relationship.',
    src: source('Scholarly study of the original title', 'https://revistas.ucm.es/index.php/ESTR/article/download/57452/51753/115873'),
    fact: 'Ogawa received the 2004 Yomiuri Literary Prize for *The Housekeeper and the Professor*.',
    factSrc: source('The Japan Foundation, The Japan Foundation Awards (2023)', 'https://www.jpf.go.jp/e/about/award/archive/2023/index.html'),
    quote: { text: 'He preferred our wild, desperate guesses to silence.', attribution: 'The housekeeper recalls the Professor’s approach to teaching; translated by Stephen Snyder', source: source('Macmillan excerpt, The Housekeeper and the Professor', 'https://us.macmillan.com/books/9781250375971/thehousekeeperandtheprofessor/') },
    pending: 'Quotation pending: the English translation is by Stephen Snyder; verify the catalog’s edition and page before quoting.'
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
  if (key === 'The Housekeeper and the Professor (Yōko Ogawa)') record.notes.push({ label: 'Publisher synopsis and translation', text: 'Macmillan identifies Stephen Snyder as the English translator and describes the professor’s short-term memory as lasting eighty minutes.', source: source('Macmillan, The Housekeeper and the Professor', 'https://us.macmillan.com/books/9781250375971/thehousekeeperandtheprofessor/') });
  record.notes.push({ label: 'A detail behind the work', text: item.fact, source: item.factSrc });
  if (item.quote && !record.quote?.source?.url) record.quote = item.quote;
  if (item.pending && !record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: item.pending });
  updated++;
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);
authors['Haruki Murakami'] = {
  born: 'Born 12 January 1949 in Kyoto, Japan.',
  lifeNote: 'Haruki Murakami grew up in Kobe and studied literature at Waseda University in Tokyo. Before publishing his first novel, he ran a jazz club with his wife; music, popular culture, and the rhythms of urban life later became recurring elements in his fiction. His 1979 debut, *Hear the Wind Sing*, won the Gunzō New Writers’ Prize. Murakami’s novels often begin in recognizable contemporary settings and then admit dreamlike or uncanny events, using that shift to examine loneliness, memory, desire, and social violence. He has also translated American writers including Raymond Carver and F. Scott Fitzgerald, and received the 2023 Princess of Asturias Award for Literature.',
  funFacts: [
    { kind: 'A jazz club before the novels', text: 'Murakami ran a jazz club in Tokyo before his first novel appeared; music remains a defining presence in his fiction.', source: source('Fundación Princesa de Asturias, Haruki Murakami', 'https://www.fpa.es/en/princess-of-asturias-awards/laureates/2023-haruki-murakami/') },
    { kind: 'A prize-winning debut', text: 'His first novel, *Hear the Wind Sing* (1979), won the Gunzō New Writers’ Prize and began what is often called the Rat Trilogy.', source: source('Fundación Princesa de Asturias, Haruki Murakami', 'https://www.fpa.es/en/princess-of-asturias-awards/laureates/2023-haruki-murakami/') },
    { kind: 'Novelist and literary translator', text: 'Murakami has translated works by Raymond Carver, F. Scott Fitzgerald, Truman Capote, J. D. Salinger, and John Irving into Japanese.', source: source('Fundación Princesa de Asturias, Haruki Murakami', 'https://www.fpa.es/en/princess-of-asturias-awards/laureates/2023-haruki-murakami/') }
  ],
  factSources: [source('Fundación Princesa de Asturias, Haruki Murakami', 'https://www.fpa.es/en/princess-of-asturias-awards/laureates/2023-haruki-murakami/')],
  influenceNote: 'Murakami is among the most widely read Japanese novelists internationally. His fiction carries ordinary modern settings into surreal and metaphysical territory, while recurring interests in music, popular culture, isolation, memory, and historical trauma have influenced readers and writers across languages. His international literary recognition includes the 2023 Princess of Asturias Award for Literature.',
  signatureTerm: { term: 'The uncanny everyday', summary: 'A recognizable daily world in which improbable events arrive without fully displacing ordinary life.', text: 'Murakami’s characters may move from routine errands into dreamlike or impossible situations while continuing to treat both as parts of lived experience.' }
};
authors['Yōko Ogawa'] = {
  born: 'Born in 1962 in Okayama Prefecture, Japan.',
  lifeNote: 'Yōko Ogawa debuted in 1988 after winning a new-writer award from a literary magazine; she won the Akutagawa Prize in 1991 for “Pregnancy Diary.” Across novels and short fiction, she often builds quiet, enclosed worlds where memory, disappearance, bodily vulnerability, and the care people show one another carry unusual weight. *The Housekeeper and the Professor* won the 2004 Yomiuri Literary Prize, while *The Memory Police* brought her work to a broad international readership through its English translation and major prize recognition. Ogawa received the Japan Foundation Award in 2023 for her contribution to international understanding through literature and the Japanese language.',
  funFacts: [
    { kind: 'A rapid early recognition', text: 'Ogawa debuted in 1988 and won the Akutagawa Prize three years later for “Pregnancy Diary.”', source: source('The Japan Foundation, The Japan Foundation Awards (2023)', 'https://www.jpf.go.jp/e/about/award/archive/2023/index.html') },
    { kind: 'A recurring attention to memory and loss', text: 'The Japan Foundation describes Ogawa’s fiction through recurring figures of memory loss, disappearance, relics, and compassionate mourning—concerns especially visible in *The Memory Police*.', source: source('The Japan Foundation, The Japan Foundation Awards (2023)', 'https://www.jpf.go.jp/e/about/award/archive/2023/index.html') },
    { kind: 'An international readership through translation', text: 'By mid-2023, the Japan Foundation reported that 36 of Ogawa’s works had been translated into 37 languages overseas.', source: source('The Japan Foundation, The Japan Foundation Awards (2023)', 'https://www.jpf.go.jp/e/about/award/archive/2023/index.html') }
  ],
  factSources: [source('The Japan Foundation, The Japan Foundation Awards (2023)', 'https://www.jpf.go.jp/e/about/award/archive/2023/index.html'), source('Penguin Random House, Yoko Ogawa', 'https://www.penguinrandomhouse.com/authors/306675/yoko-ogawa/')],
  influenceNote: 'Ogawa is a leading contemporary Japanese writer whose restrained, often uncanny fiction has developed a substantial international readership in translation. Her stories make memory and loss intimate while quietly questioning systems that classify, surveil, or rationalize human life; *The Memory Police* was shortlisted for the 2020 International Booker Prize and finalist for the 2019 National Book Award for Translated Literature.',
  signatureTerm: { term: 'Quiet dystopia', summary: 'A speculative world whose coercion is rendered through restrained prose and everyday routines.', text: 'Ogawa’s unsettling premises often unfold through small domestic details, making political and emotional loss feel close to ordinary life.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 2 author profiles.`);
