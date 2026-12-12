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
  'Peer Gynt (Henrik Ibsen)': {
    description: 'A gifted braggart leaves his mother and rural Norway behind for a life of escape, adventure, and reinvention. Ibsen’s five-act verse drama carries Peer from folk-tale mountains to distant cities and back, mixing comic fantasy with a searching question: after a lifetime of changing roles, what makes a person truly himself?',
    context: 'Published in 1867 as a “dramatic poem,” Peer Gynt draws loosely on Norwegian folk material and was written as a work to be read before it became a celebrated stage play. Its fantastical journey and self-questioning hero bring folklore into conversation with Ibsen’s criticism of evasion and self-interest.',
    src: source('National Library of Norway, Henrik Ibsen and Peer Gynt; Norwegian Ibsen Company', 'https://www.norwegianibsencompany.com/peer-gynt/'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator; the wording of this verse play varies substantially across translations.'
  },
  'Hunger (Knut Hamsun)': {
    description: 'An unnamed young writer wanders Kristiania, trying to keep his dignity and his work alive as hunger pushes his thoughts between pride, generosity, invention, and collapse. Hamsun makes the city’s streets and small encounters part of an intensely close study of a mind under physical strain, turning the usual plot of a struggling artist into a modernist portrait of consciousness.',
    context: 'First published in Norwegian in 1890, Sult (Hunger) is widely recognized as an early landmark of European modernism. Hamsun described his aim as portraying the strange life of the mind and “the mysteries of the nerves in a starving body”; this wording is quoted here only as stated in the cited Penguin edition, not as an independent translation.',
    src: source('Penguin Random House, Hunger (Sverre Lyngstad translation)', 'https://www.penguinrandomhouse.com/books/330496/hunger-by-knut-hamsun-translated-with-an-introduction-and-notes-by-sverre-lyngstad/'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator. The cited Penguin Classics edition is translated by Sverre Lyngstad.'
  },
  'Growth of the Soil (Knut Hamsun)': {
    description: 'Isak clears a homestead in northern Norway and, with Inger, builds a farm and family from the land. As other settlers arrive and modern commerce reaches the valley, the novel follows a community taking shape around labor, inheritance, ambition, and change. Its title points to the literal cultivation at the center of the story and to the slow expansion of a human settlement.',
    context: 'Markens Grøde was published in 1917. Hamsun received the 1920 Nobel Prize in Literature for his body of work, with the Swedish Academy singling out this novel; the English title Growth of the Soil reflects its focus on cultivation and the bond between people and land. The cited Penguin translation is by Sverre Lyngstad.',
    src: source('Penguin Random House, Growth of the Soil (Sverre Lyngstad translation)', 'https://www.penguinrandomhouse.com/books/294436/growth-of-the-soil-by-knut-hamsun/'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator. The cited Penguin Classics edition is translated by Sverre Lyngstad.'
  },
  'Kristin Lavransdatter (Sigrid Undset)': {
    description: 'Set in fourteenth-century Norway, this historical epic follows Kristin from childhood into adult life as her fierce attachment to her father, her love for the impulsive Erlend, and the obligations of marriage and family pull her in competing directions. Across a lifetime shaped by private choices and public upheaval, Undset renders medieval religious, social, and domestic life in unusually concrete detail.',
    context: 'Kristin Lavransdatter is a trilogy, first published from 1920 to 1922 and often issued in English as one volume. Its three original titles are Kransen (The Wreath), Husfrue (The Wife), and Korset (The Cross). Tiina Nunnally’s award-winning English translation is distinct from earlier translations, so quotations must be tied to a named edition.',
    src: source('Penguin Random House, Kristin Lavransdatter', 'https://www.penguinrandomhouse.com/books/297272/kristin-lavransdatter-by-sigrid-undset-translated-with-notes-by-tiina-nunnally-introduction-by-brad-leithauser/9780143039167/'),
    pending: 'Quotation pending: the catalog does not identify its English edition or translator. The cited Penguin Classics edition is translated by Tiina Nunnally.'
  },
  'Septology (Jon Fosse)': {
    description: 'An aging painter named Asle lives alone on Norway’s west coast, where his work, memories, faith, and ordinary encounters open into a long meditation on the life he has lived. In the city is another painter, also named Asle, whose existence seems to mirror and unsettle his own. The title names the novel’s seven linked parts, published across three volumes; Fosse binds them with repetition and a prose flow without full stops.',
    context: 'Septologien consists of seven parts published as three volumes: The Other Name, I Is Another, and A New Name. The Nobel Prize’s account describes the two Asles as artist friends and a kind of doppelgängers; the cycle’s seven-part structure and uninterrupted prose are central to its distinctive form. This catalog entry treats the whole sequence, while A New Name is described separately as its concluding volume.',
    src: source('Nobel Prize, The novels of Jon Fosse; Nobel Prize 2023 biobibliography', 'https://www.nobelprize.org/uploads/2023/10/Speakersmanuscript_Literature_2023_Nobelprizelessons.pdf'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator. The English volumes are translated by Damion Searls.'
  },
  'A New Name (Jon Fosse)': {
    description: 'The closing volume of Jon Fosse’s Septology returns to the painter Asle, an aging widower on Norway’s west coast, and to the other Asle who appears to live a parallel life in the city. Through memory, friendship, art, and religious reflection, the book gathers the cycle’s recurring questions about identity and time into a final movement. Its subtitle, Septology VI–VII, identifies the last two of the sequence’s seven parts.',
    context: 'A New Name is Septology VI–VII, the final volume of Fosse’s seven-part novel; the series is written as continuous prose without full stops. Transit Books credits the English translation to Damion Searls. The 2022 National Book Foundation finalist profile notes Asle’s life as a painter and widower and the second Asle as his double.',
    src: source('National Book Foundation, A New Name: Septology VI–VII; Transit Books', 'https://www.nationalbook.org/books/a-new-name-septology-vi-vii/'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator. The cited English edition is translated by Damion Searls.'
  }
};

let updated = 0;
for (const group of catalog.library || []) {
  for (const book of group.books || []) {
    const key = `${book.title} (${group.author?.name})`;
    const item = entries[key];
    if (!item) continue;
    book.description = item.description;
    const record = books[key] || (books[key] = {});
    record.synopsis = item.description;
    record.quote = null;
    record.notes = (record.notes || []).filter(note => !['Description context and source', 'Quotation status'].includes(note.label));
    record.notes.unshift({ label: 'Description context and source', text: item.context, source: item.src });
    record.notes.push({ label: 'Quotation status', text: item.pending });
    updated++;
  }
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);

authors['Henrik Ibsen'] = {
  born: 'Born 20 March 1828 in Skien, Norway · died 23 May 1906 in Kristiania (now Oslo).',
  lifeNote: 'Henrik Ibsen was a Norwegian playwright whose work helped reshape modern drama. He trained and worked in pharmacy before joining the theatre, then served as a stage director and playwright in Bergen and Kristiania. In 1864 he left Norway and spent 27 years abroad, writing verse dramas such as Brand and Peer Gynt before turning to the contemporary social and psychological plays—including A Doll’s House and Ghosts—that made his work internationally influential. He returned to Norway in 1891.',
  funFacts: [
    { kind: 'A play first imagined for reading', text: 'Ibsen called Peer Gynt a “dramatic poem”; although it was not initially conceived for the stage, it later became one of his most performed works.', source: source('National Library of Norway, Henrik Ibsen', 'https://www.nb.no/nationaltheatret/e_om_ibsen.htm') },
    { kind: 'Years abroad', text: 'After leaving Norway in 1864, Ibsen lived abroad for 27 years, including in Italy and Germany, before settling again in Kristiania.', source: source('Telemark Museum, Facts about Henrik Ibsen', 'https://www.telemarkmuseum.no/en/henrik-ibsen-museum/fakta-om-henrik-ibsen/') },
    { kind: 'From verse to modern social drama', text: 'Ibsen’s work spans early verse dramas such as Peer Gynt and later plays that scrutinize social convention, family power, and psychological conflict.', source: source('National Library of Norway, Henrik Ibsen', 'https://www.nb.no/nationaltheatret/e_om_ibsen.htm') }
  ],
  influenceNote: 'Ibsen is a foundational figure in modern theatre. His later plays made private domestic conflicts subjects for public debate and influenced realist drama and playwrights across Europe and beyond; his earlier verse works show a more symbolic and fantastical side of the same writer.',
  signatureTerm: { term: 'Modern drama', summary: 'A theatre tradition that brings social structures and private psychological conflict into sustained dramatic scrutiny.', text: 'Ibsen helped establish the modern play as a forum for examining how family life, social expectation, and individual freedom shape one another.' }
};

authors['Knut Hamsun'] = {
  born: 'Born 4 August 1859 in Vågå, Norway · died 19 February 1952 at Nørholm, near Grimstad.',
  lifeNote: 'Knut Hamsun was a Norwegian novelist whose early work helped redirect European fiction toward unstable perception and inner consciousness. He spent years in poverty and worked in Norway and the United States before Hunger (1890) brought him recognition; he later wrote the rural epic Growth of the Soil, for which he received the 1920 Nobel Prize in Literature. His literary legacy is inseparable from his political record: during the Second World War he supported the German occupation of Norway and disseminated pro-German views. After the war he was found liable in a civil case and ordered to pay compensation to the Norwegian state.',
  funFacts: [
    { kind: 'An early modernist landmark', text: 'Hunger is often treated as a pioneering European modernist novel for its close attention to a narrator’s changing mental states.', source: source('Store norske leksikon, Knut Hamsun', 'https://snl.no/Knut_Hamsun') },
    { kind: 'A Nobel-recognized rural epic', text: 'Hamsun received the 1920 Nobel Prize in Literature on the basis of Growth of the Soil, while the prize recognized his body of work.', source: source('Penguin Random House, Growth of the Soil', 'https://www.penguinrandomhouse.com/books/294436/growth-of-the-soil-by-knut-hamsun/') },
    { kind: 'A contested legacy', text: 'Hamsun supported the German occupation of Norway during the Second World War. He was not criminally prosecuted for treason, but in 1948 the Norwegian Supreme Court ordered him to pay compensation to the state; his political record remains essential context for reading his career.', source: source('Store norske leksikon, Knut Hamsun; Hamsun Museum, Knut Hamsun in Eide and Grimstad', 'https://snl.no/Knut_Hamsun') }
  ],
  influenceNote: 'Hamsun’s early fiction had a major influence on modernist writers through its attention to irrational thought, mood, and bodily experience. That formal importance coexists with his support for Nazi Germany’s occupation of Norway, a documented political choice that continues to shape the reception of his work.',
  signatureTerm: { term: 'Psychological modernism', summary: 'Narrative that follows shifts in perception, emotion, and thought rather than relying only on external action.', text: 'Hunger helped make a disoriented, self-observing consciousness a central subject of the modern novel.' }
};

authors['Sigrid Undset'] = {
  born: 'Born 20 May 1882 in Kalundborg, Denmark · died 10 June 1949 in Lillehammer, Norway.',
  lifeNote: 'Sigrid Undset was a Norwegian novelist and essayist, widely known for combining close observation of daily life with historical fiction. The daughter of an archaeologist, she grew up in Kristiania (now Oslo), left school at 16, and worked as an office clerk before establishing herself as a writer. Her medieval trilogy Kristin Lavransdatter (1920–22) brought international recognition and the 1928 Nobel Prize in Literature. After years of study she converted to Catholicism in 1924. She opposed Nazism, fled Norway after the German invasion in 1940, and worked in the United States to support Norway and the Allied cause before returning after the war.',
  funFacts: [
    { kind: 'A working life before literary fame', text: 'After her father’s death, Undset left school and worked as a clerk in an engineering office; that experience gave her firsthand knowledge of middle-class and working life that informed her early contemporary novels.', source: source('Store norske leksikon, Sigrid Undset', 'https://snl.no/Sigrid_Undset') },
    { kind: 'A major medieval trilogy', text: 'Kristin Lavransdatter follows a woman’s life in fourteenth-century Norway and became Undset’s best-known work; the Nobel Prize recognized her powerful descriptions of Nordic medieval life.', source: source('Store norske leksikon, Sigrid Undset', 'https://snl.no/Sigrid_Undset') },
    { kind: 'Exile and resistance', text: 'After the Nazi invasion of Norway, Undset escaped to the United States, where she spoke and wrote in support of occupied Norway and democratic ideals.', source: source('Bjerkebæk, Sigrid Undset chronology', 'https://eng.bjerkebek.no/sigrid-undset/chronology') }
  ],
  influenceNote: 'Undset is a central Norwegian writer of the twentieth century. Her historically grounded fiction is valued for bringing medieval settings to life through domestic routines, religious belief, political pressure, and women’s choices; her public opposition to Nazism also made her an important voice in wartime Norway and exile.',
  signatureTerm: { term: 'Historical realism', summary: 'Historical fiction built from careful attention to material life, social custom, and the beliefs of its period.', text: 'Undset’s medieval novels make the past legible through work, family, faith, and ordinary obligations as much as through rulers and battles.' }
};

authors['Jon Fosse'] = {
  born: 'Born in 1959 on Norway’s west coast.',
  lifeNote: 'Jon Fosse is a Norwegian novelist and playwright who writes in Nynorsk, one of Norway’s written languages. He studied comparative literature at the University of Bergen and made his prose debut with Raudt, svart (Red, Black) in 1983; his breakthrough as a dramatist followed in the 1990s. Across plays, novels, poetry, and essays, he uses repetition, pauses, and spare language to approach memory, love, faith, and mortality. He received the 2023 Nobel Prize in Literature for innovative plays and prose that give voice to the unsayable.',
  funFacts: [
    { kind: 'Seven parts, three volumes', text: 'Septology consists of seven parts published in three volumes and follows two painters, both named Asle, whose lives echo and diverge from one another.', source: source('Nobel Prize, The novels of Jon Fosse', 'https://www.nobelprize.org/uploads/2023/10/Speakersmanuscript_Literature_2023_Nobelprizelessons.pdf') },
    { kind: 'A prolific theatre writer', text: 'Since his fiction debut in 1983, Fosse has written across genres and produced more than forty plays, with productions staged internationally.', source: source('National Book Foundation, Jon Fosse', 'https://www.nationalbook.org/people/jon-fosse/') },
    { kind: 'Writing in Nynorsk', text: 'Fosse writes in Nynorsk, one of Norway’s two official written standards; the Nobel Prize recognized the distinctive innovations of his plays and prose.', source: source('NORLA, Jon Fosse; Nobel Prize, Literature 2023', 'https://norla.no/en/resources/nobel-prize/jon-fosse') }
  ],
  influenceNote: 'Fosse is one of the most prominent contemporary European playwrights and novelists. His repetitive, pared-back style gives silence and recurrence structural force, and his 2023 Nobel Prize brought new international attention to literature written in Nynorsk.',
  signatureTerm: { term: 'Slow prose', summary: 'Fosse’s phrase for fiction shaped by repetition, pauses, and a deliberately unhurried rhythm.', text: 'In Septology, recurring phrases and an uninterrupted sentence-like flow make reading time part of the work’s meditation on memory and consciousness.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
