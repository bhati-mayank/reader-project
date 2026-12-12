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
  "The Makioka Sisters (Jun'ichirō Tanizaki)": {
    description: 'In the years before the Second World War, four sisters from a once-prosperous Osaka family try to hold together familiar customs as marriage negotiations, changing fortunes, and new social expectations reshape their lives. The narrative moves through visits, festivals, travel, and family deliberations, finding drama in the careful rituals through which the sisters protect status and belonging. The Japanese title, *Sasameyuki*, means “light snow”; its image of delicate, accumulating change suits a novel attentive to the gradual transformation of both a family and its world.',
    context: 'Tanizaki wrote *Sasameyuki* (literally “light snow”) during the war years; serialization was stopped by wartime authorities, and the novel was completed in 1948. The English title *The Makioka Sisters* foregrounds the family at its center. The novel follows four daughters of a declining Osaka merchant family and their efforts to sustain its social customs.',
    src: source('National Diet Library of Japan, Tanizaki Junichiro; Penguin Random House, Junichiro Tanizaki', 'https://www.ndl.go.jp/portrait/e/datas/6058/index.html'),
    fact: 'Wartime authorities stopped the novel’s serialization, but Tanizaki continued writing it privately and completed the work in 1948.',
    factSrc: source('National Diet Library of Japan, Tanizaki Junichiro', 'https://www.ndl.go.jp/portrait/e/datas/6058/index.html'),
    pending: 'Quotation pending: identify a translation before quoting; the English edition is translated by Edward G. Seidensticker, and wording varies by edition.'
  },
  'In Praise of Shadows (Jun\'ichirō Tanizaki)': {
    description: 'Tanizaki reflects on the feel of traditional Japanese interiors, where dim light, patinated surfaces, paper screens, lacquer, food, and architecture shape how objects are seen and used. The essay moves through concrete examples rather than offering a neutral survey of national taste: it is one writer’s argument about what modern electric brightness can obscure and what shadow allows the eye to notice. Its Japanese title, *In’ei Raisan*, means “In Praise of Shadows”; reading the book as a personal aesthetic meditation keeps its claims rooted in Tanizaki’s historical moment and point of view.',
    context: 'First published in Japanese in 1933–34, *In’ei Raisan* is an essay on aesthetics, architecture, materials, and light. It became a widely read English-language work after its 1955 translation by Edward Seidensticker; later translations and editions also circulate.',
    src: source('Tuttle Publishing, In Praise of Shadows; PIE International, In Praise of Shadows', 'https://www.tuttle.co.jp/products/show/isbn%3A9784805318041/language%3Aen'),
    fact: 'The essay has influenced readers well beyond literature, including architect Tadao Ando; its interest in shadow and materials is often taken up in discussions of Japanese design.',
    factSrc: source('PIE International, In Praise of Shadows', 'https://pie.co.jp/book/i/5012/?lang=europe'),
    pending: 'Quotation pending: the catalog does not specify an English edition; several translations render Tanizaki’s aesthetic terms differently.'
  },
  'Snow Country (Yasunari Kawabata)': {
    description: 'Shimamura, a wealthy Tokyo dilettante, repeatedly travels to a remote hot-spring town in Japan’s snow country, where he becomes involved with Komako, a geisha whose working life and emotional commitments differ sharply from his own. Their encounters unfold against cold landscapes, train windows, and the rituals of the inn, with Kawabata allowing gestures and absences to carry as much weight as explanation. The title’s “snow country” is both a specific northern setting and a world whose beauty intensifies the distance between the people who meet there.',
    context: 'Kawabata developed the novel over more than a decade, publishing its sections in installments before completing the book. *Snow Country* is among the three novels the Nobel Committee specifically named when awarding Kawabata the 1968 prize; the English translations differ in how they render his deliberately spare prose.',
    src: source('Penguin, Snow Country; Nobel Prize, Yasunari Kawabata', 'https://www.penguinrandomhouse.com/books/90459/snow-country-by-yasunari-kawabata/'),
    fact: 'Kawabata revised and expanded the work over many years; its first published sections appeared in the 1930s, while a complete version came later.',
    factSrc: source('Penguin Random House, Yasunari Kawabata', 'https://www.penguinrandomhouse.com/authors/15208/yasunari-kawabata/'),
    pending: 'Quotation pending: identify which English translation the catalog represents; the novel’s famous opening is translated differently across editions.'
  },
  'The Sound of the Mountain (Yasunari Kawabata)': {
    description: 'As he approaches retirement, Shingo Ogata begins to notice lapses of memory, disturbing dreams, and a faint sound he believes is coming from the mountain near his home. His attention settles on the fragile ties within his family, especially the quiet distress and unresolved attachments surrounding his son and daughter-in-law. Kawabata’s title turns Shingo’s private apprehension into a sound that may be natural, symbolic, or both, while the novel’s restrained scenes register the pressures of aging and postwar domestic life.',
    context: 'Serialized between 1949 and 1954, the novel centers on the aging businessman Shingo and his family in postwar Japan. Kawabata uses his perceptions and family relationships to examine aging, memory, desire, and generational change.',
    src: source('Penguin, The Sound of the Mountain; Yasunari Kawabata Memorial Museum / Ibaraki City profile', 'https://www.penguin.co.uk/books/177351/the-sound-of-the-mountain-by-yasunari-kawabata/9780141192628'),
    fact: 'Kawabata serialized the novel over several years; its episodic structure follows the calendar of Shingo’s family life rather than compressing events into a short crisis.',
    factSrc: source('Ibaraki City, Profile of Yasunari Kawabata', 'https://www.city.ibaraki.osaka.jp/kikou/shimin/bunka/menu/kawabata/bungakuknnnituite/profilekawabata.html'),
    pending: 'Quotation pending: the catalog does not name the English translation or edition; confirm the text and page before quoting.'
  },
  'The Old Capital (Yasunari Kawabata)': {
    description: 'Chieko, the adopted daughter of a Kyoto kimono designer, moves through the city’s old districts and seasonal festivals while trying to understand the story of her origins. The novel sets family intimacy beside Kyoto’s changing crafts and customs, treating the historic city as a living environment rather than a static backdrop. Its title names Kyoto, the former imperial capital, but the book’s quiet focus is on how the city’s inherited traditions are carried by ordinary people and vulnerable relationships.',
    context: 'First published in 1962, *The Old Capital* is set in Kyoto and follows Chieko, the adopted daughter of a kimono designer and his wife. The novel was one of the three works specifically cited by the Nobel Committee in 1968.',
    src: source('Penguin Random House, The Old Capital; Ibaraki City, Profile of Yasunari Kawabata', 'https://www.penguinrandomhouse.com/books/674875/the-old-capital-by-yasunari-kawabata/'),
    fact: 'The city’s annual festivals and traditional crafts provide the novel’s calendar and texture; Kawabata uses Kyoto’s seasonal life to frame Chieko’s private search for belonging.',
    factSrc: source('Tuttle Publishing, The Old Capital', 'https://www.tuttle.co.jp/products/show/isbn%3A9784805317976/language%3Aen'),
    pending: 'Quotation pending: identify the English edition before quoting; the novel has more than one translation.'
  },
  'The Sea of Fertility (Yukio Mishima)': {
    description: 'Mishima’s final work is a four-novel sequence following Honda, a man who becomes convinced that a friend from his youth returns in successive lives. Across the series, the changing fortunes of individuals are set against Japan’s passage from the early twentieth century into the postwar era, and Honda’s belief becomes a way to test what memory can preserve. The sequence comprises *Spring Snow*, *Runaway Horses*, *The Temple of Dawn*, and *The Decay of the Angel*; it is designed as a connected tetralogy, not a standalone novel with one plot arc.',
    context: 'The Japanese title is *Hōjō no Umi*. The tetralogy was serialized and published between 1965 and 1971, with four novels following Honda across twentieth-century Japan. Mishima completed the manuscript of the last volume on the day he died in 1970; that volume was published posthumously.',
    src: source('The Guardian, Rereading The Sea of Fertility tetralogy; Penguin Random House, Yukio Mishima', 'https://www.theguardian.com/books/2011/jun/03/rereading-yukio-mishima-sea-of-fertility-tetralogy'),
    fact: 'Mishima delivered the final manuscript to his publisher on 25 November 1970, shortly before his death; the last volume appeared after his death.',
    factSrc: source('Penguin Random House, Yukio Mishima', 'https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/'),
    pending: 'Quotation pending: identify the volume, translator, and edition; the catalog entry represents a four-volume sequence with multiple English editions.'
  },
  'Confessions of a Mask (Yukio Mishima)': {
    description: 'A young man reflects on childhood and adolescence while trying to understand desires that do not fit the public idea of a “normal” life. He learns to perform a social self that can pass in postwar Japan, and Mishima makes the distance between that mask and the narrator’s private imagination the novel’s central tension. The book is often called semi-autobiographical, but it is a constructed first-person novel rather than a factual memoir; its title points to the deliberate performance through which the narrator negotiates identity.',
    context: 'Published in Japanese in 1949, *Kamen no Kokuhaku* helped establish Mishima’s literary reputation. The novel is semi-autobiographical in subject and feeling, but its first-person narrator and events are literary constructions. Meredith Weatherby’s English translation appeared in 1958.',
    src: source('New Directions, Confessions of a Mask; Penguin Random House, Yukio Mishima', 'https://www.ndbooks.com/book/confessions-of-a-mask/'),
    fact: 'Mishima published the novel at age twenty-four; its candid treatment of sexuality and social performance made it an early landmark in his career.',
    factSrc: source('New Directions, Confessions of a Mask; Penguin Random House, Yukio Mishima', 'https://www.ndbooks.com/book/confessions-of-a-mask/'),
    pending: 'Quotation pending: the catalog does not specify whether it uses Meredith Weatherby’s English translation or a later edition.'
  },
  'The Temple of the Golden Pavilion (Yukio Mishima)': {
    description: 'Mizoguchi, a young acolyte troubled by a stammer and by his own sense of inadequacy, becomes fixated on the beauty of Kyoto’s Golden Pavilion. As the temple’s image grows more powerful in his mind, the novel traces the uneasy relation between ideal beauty, envy, and the urge to possess or destroy what cannot be matched. Mishima based the story on the 1950 arson of Kinkaku-ji, but the novel’s narrator and motives are fictional, shaped into a philosophical and psychological study rather than a report of the crime.',
    context: 'Published in Japanese in 1956, the novel was inspired by the real 1950 burning of the Golden Pavilion at Kinkaku-ji by a novice monk. Mishima’s fictionalized account is not a documentary reconstruction; its interest lies in the narrator’s obsessive relation to beauty.',
    src: source('National Diet Library of Japan, Yukio Mishima bibliographic records; Penguin Random House, Yukio Mishima', 'https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/'),
    fact: 'The novel turns a widely reported 1950 arson into fiction; the real Kinkaku-ji was rebuilt and reopened in 1955, before Mishima published the book.',
    factSrc: source('Japan Reference, Yukio Mishima; Penguin Random House, Yukio Mishima', 'https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/'),
    pending: 'Quotation pending: identify the English translation and edition before quoting; the novel has been translated more than once.'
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
authors["Jun'ichirō Tanizaki"] = {
  born: 'Born 24 July 1886 in Tokyo, Japan · died 30 July 1965 in Yugawara, Japan.',
  lifeNote: 'Jun’ichirō Tanizaki was one of the major novelists of modern Japanese literature, known for erotic and psychological fiction, formal experimentation, and close attention to aesthetics. He made his literary debut while studying at Tokyo Imperial University, and his early work engaged with modernism and Western influence. After the 1923 Great Kantō Earthquake he moved to the Kansai region, where his writing increasingly drew on classical Japanese literature and regional culture. He continued to work through the wartime years, completing *The Makioka Sisters* in 1948 after authorities had stopped its serialization. His essay *In Praise of Shadows* remains a widely read reflection on architecture, light, and material culture.',
  funFacts: [
    { kind: 'A major move after the 1923 earthquake', text: 'After the Great Kantō Earthquake, Tanizaki moved from Tokyo to the Kansai region; the shift influenced his setting, language, and relation to classical Japanese traditions.', source: source('National Diet Library of Japan, Tanizaki Junichiro', 'https://www.ndl.go.jp/portrait/e/datas/6058/index.html') },
    { kind: 'Modernist and classical at once', text: 'His career moved from modernist works such as *Naomi* toward novels deeply engaged with classical Japanese literature, including his modern-Japanese translations of *The Tale of Genji*.', source: source('Penguin Random House, Junichiro Tanizaki', 'https://www.penguinrandomhouse.com/authors/30534/junichiro-tanizaki/') },
    { kind: 'Writing continued under wartime censorship', text: 'Officials halted publication of *The Makioka Sisters*, but Tanizaki continued the novel privately until its completion in 1948.', source: source('National Diet Library of Japan, Tanizaki Junichiro', 'https://www.ndl.go.jp/portrait/e/datas/6058/index.html') }
  ],
  factSources: [source('National Diet Library of Japan, Tanizaki Junichiro', 'https://www.ndl.go.jp/portrait/e/datas/6058/index.html'), source('Routledge Encyclopedia of Modernism, Tanizaki Jun’ichirō', 'https://www.rem.routledge.com/articles/tanizaki-junichiro-1886-1965')],
  influenceNote: 'Tanizaki is a central figure in modern Japanese fiction whose work ranges from urban modernism to intricate portraits of family, desire, and inherited custom. His writing and essays have shaped international discussions of Japanese aesthetics, while their changing relationship to modernity and tradition resist a single, timeless idea of Japanese culture.',
  signatureTerm: { term: 'Aesthetic attention', summary: 'A close interest in how beauty, desire, and social power are made through material detail.', text: 'Tanizaki makes rooms, clothing, light, and gesture part of the action, letting what characters find beautiful reveal what they value and fear.' }
};
authors['Yasunari Kawabata'] = {
  born: 'Born 14 June 1899 in Osaka, Japan · died 16 April 1972 in Zushi, Japan.',
  lifeNote: 'Yasunari Kawabata was a novelist and short-story writer whose spare, lyrical prose became one of the most influential styles in modern Japanese literature. Orphaned young, he was raised by relatives and later studied at Tokyo Imperial University. He entered literary life through the modernist journal *Bungei Jidai* and developed fiction attentive to solitude, beauty, erotic attachment, and loss. Works such as *Snow Country*, *The Sound of the Mountain*, and *The Old Capital* brought him international recognition. In 1968 he became the first Japanese writer to receive the Nobel Prize in Literature; he died in 1972.',
  funFacts: [
    { kind: 'Orphaned in childhood', text: 'Kawabata lost both parents before age three and later lost the grandparents who raised him while he was still a teenager; loneliness became a recurring pressure in his fiction.', source: source('Ibaraki City, Profile of Yasunari Kawabata', 'https://www.city.ibaraki.osaka.jp/kikou/shimin/bunka/menu/kawabata/bungakuknnnituite/profilekawabata.html') },
    { kind: 'The first Japanese Nobel laureate in literature', text: 'Kawabata received the 1968 Nobel Prize in Literature, the first Japanese writer to do so; the committee highlighted *Snow Country*, *Thousand Cranes*, and *The Old Capital*.', source: source('Nobel Prize, Yasunari Kawabata', 'https://www.nobelprize.org/prizes/literature/1968/summary/') },
    { kind: 'An early and lifelong commitment to short forms', text: 'Kawabata published stories while still in school and continued to write short “palm-of-the-hand” fiction alongside his novels throughout his career.', source: source('Penguin Random House, Yasunari Kawabata', 'https://www.penguinrandomhouse.com/authors/15208/yasunari-kawabata/') }
  ],
  factSources: [source('Ibaraki City, Profile of Yasunari Kawabata', 'https://www.city.ibaraki.osaka.jp/kikou/shimin/bunka/menu/kawabata/bungakuknnnituite/profilekawabata.html'), source('Nobel Prize, Yasunari Kawabata', 'https://www.nobelprize.org/prizes/literature/1968/summary/')],
  influenceNote: 'Kawabata’s writing is recognized for its formal restraint, lyrical imagery, and sensitivity to beauty intertwined with loss. His work helped bring modern Japanese literature to a global readership and continues to influence fiction that builds emotional meaning through silence, gesture, and sensory detail.',
  signatureTerm: { term: 'Lyrical minimalism', summary: 'A prose style that leaves emotional meaning to image, rhythm, gesture, and omission.', text: 'Kawabata’s short sentences and pauses make the reader participate in what characters cannot or will not fully say.' }
};
authors['Yukio Mishima'] = {
  born: 'Born 14 January 1925 in Tokyo, Japan · died 25 November 1970 in Tokyo.',
  lifeNote: 'Yukio Mishima, born Kimitake Hiraoka, was a prolific novelist, playwright, essayist, and public figure whose work joined formal beauty to questions of sexuality, discipline, violence, and national identity. He rose to prominence with *Confessions of a Mask* in 1949, then wrote across literary genres while cultivating a carefully staged public persona. Mishima’s political life became increasingly nationalist: he founded the Tatenokai, a private civilian society organized around martial training and imperial restoration. On 25 November 1970, he and members of the group entered the Self-Defense Forces headquarters in Tokyo and urged soldiers to rise; the appeal failed, and Mishima died by seppuku. His art and politics remain inseparable subjects of debate, and his literary achievement should be considered alongside this documented political extremism.',
  funFacts: [
    { kind: 'An extraordinarily broad body of work', text: 'Mishima published novels, plays, short stories, essays, and criticism throughout his adult life; his four-volume *Sea of Fertility* was his final major work.', source: source('Penguin Random House, Yukio Mishima', 'https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/') },
    { kind: 'A completed tetralogy delivered on his final day', text: 'On the day of the 1970 Ichigaya incident, Mishima’s publisher received the manuscript for the final volume of *The Sea of Fertility*; it was published posthumously.', source: source('The Guardian, Rereading The Sea of Fertility', 'https://www.theguardian.com/books/2011/jun/03/rereading-yukio-mishima-sea-of-fertility-tetralogy') },
    { kind: 'The Tatenokai and the 1970 incident', text: 'Mishima founded the nationalist Tatenokai. He and four members entered Camp Ichigaya and called on Self-Defense Forces soldiers to stage a coup and restore political power to the emperor; after the appeal failed, Mishima died by seppuku.', source: source('Japan Foundation, Japan Book News: Yukio Mishima; Japan Incident Database, The Mishima Incident', 'https://www.bookmark.jpf.go.jp/media/2024/10/JBNPDF47.pdf') }
  ],
  factSources: [source('Penguin Random House, Yukio Mishima', 'https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/'), source('Japan Foundation, Japan Book News: Yukio Mishima', 'https://www.bookmark.jpf.go.jp/media/2024/10/JBNPDF47.pdf')],
  influenceNote: 'Mishima remains one of the most widely read and contested modern Japanese writers. His novels and plays shaped postwar literature through their formal control and sustained attention to beauty, the body, and mortality; his nationalist activism and attempted coup also make the politics of his public image an essential part of his legacy.',
  signatureTerm: { term: 'Beauty and destruction', summary: 'A recurring tension in which idealized beauty seems to demand preservation while also provoking the wish to possess or destroy it.', text: 'Mishima’s fiction repeatedly tests whether beauty can survive being fixed as an ideal, or whether desire and violence are already entwined in the act of looking.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 3 author profiles.`);
