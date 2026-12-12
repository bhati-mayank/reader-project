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

const records = {
  'Faust (Johann Wolfgang von Goethe)': {
    description: 'Dissatisfied with the limits of book learning, the scholar Faust seeks a fuller experience of life and enters a dangerous bargain with Mephistopheles. Goethe’s verse drama ranges from private desire to myth, politics, and questions of human striving; its two parts reflect a work the author returned to across much of his career.',
    quote: { text: 'I ’VE studied now Philosophy / And Jurisprudence, Medicine,—', attribution: 'Faust’s opening monologue, Part I; translated from German by Bayard Taylor (1870)', source: source('Wikisource, Faust, Bayard Taylor translation, “Night”', 'https://en.wikisource.org/wiki/Faust_(trans._Bayard_Taylor)/I_night') },
    note: 'Faust is a long reworking of the early modern legend of a scholar who bargains with the Devil. Part I appeared in 1808; Goethe completed Part II shortly before his death, and it was published posthumously in 1832. An English quotation must be matched to a named translation because the verse and diction vary substantially.',
    noteSource: source('Goethe University Frankfurt, Digital Edition of Faust', 'https://aktuelles.uni-frankfurt.de/english/digital-edition-of-faust-a-deep-insight-into-how-goethe-worked-on-his-masterpiece/')
  },
  'The Sorrows of Young Werther (Johann Wolfgang von Goethe)': {
    description: 'In a sequence of letters to his friend Wilhelm, the young Werther describes his delight in nature, his encounters with local society, and his growing love for Lotte, who is engaged to another man. Goethe makes the reader inhabit Werther’s intense, shifting perspective while also showing how class and social convention narrow his choices.',
    quote: { text: 'How happy I am that I am gone!', attribution: 'Werther, letter dated 4 May; translated from German by R. Dillon Boylan', source: source('Project Gutenberg, The Sorrows of Young Werther, translated by R. Dillon Boylan', 'https://www.gutenberg.org/cache/epub/2527/pg2527-images.html') },
    note: 'Goethe’s epistolary novel appeared anonymously in 1774 and was revised in 1787. Its first-person letters make the story feel immediate, but Werther is a constructed character, not a direct diary of Goethe: the author transformed elements from his own experience and from other people’s lives into fiction.',
    noteSource: source('Klassik Stiftung Weimar, Werther portal', 'https://goethe.klassik-stiftung.de/de/uber-das-portal/experimente-und-use-cases/werther/')
  },
  'William Tell (Friedrich Schiller)': {
    description: 'In Schiller’s play, Swiss communities living under Habsburg rule resist the governor Gessler’s authority, while the legendary marksman William Tell is drawn into the conflict. The drama combines family life, local alliances, and a growing freedom movement; it reshapes a national legend rather than offering verified medieval history.',
    quote: { text: 'Durch diese hohle Gasse muss er kommen', attribution: 'Tell, Act IV, Scene 3; original German', source: source('Projekt Gutenberg, Friedrich Schiller, Wilhelm Tell', 'https://projekt-gutenberg.org/authors/friedrich-schiller/books/friedrich-schiller-wilhelm-tell/chapter/15/') },
    note: 'Schiller wrote Wilhelm Tell in 1804, drawing on the Swiss Tell legend. Goethe’s descriptions of his Swiss travels helped prompt Schiller’s interest, but the drama’s events belong to legend and should not be presented as a verified account of Swiss medieval history.',
    noteSource: source('Klassik Stiftung Weimar, Schiller’s preparatory work for Wilhelm Tell', 'https://100schaetze.klassik-stiftung.de/objekt/friedrich-schiller-exzerpte-und-vorarbeiten-zu-wilhelm-tell-um-1804/')
  },
  'The Magic Mountain (Thomas Mann)': {
    description: 'Hans Castorp travels to a Swiss sanatorium intending to visit his cousin for three weeks, but the enclosed mountain community gradually changes his sense of time and of the world below. Through its patients’ arguments about politics, science, illness, love, and death, Mann turns a stay in a clinic into a broad portrait of prewar European ideas.',
    quote: { text: 'Ein einfacher junger Mensch reiste im Hochsommer', attribution: 'Opening of Chapter 1, “Ankunft”; original German', source: source('Projekt Gutenberg, Thomas Mann, Der Zauberberg', 'https://projekt-gutenberg.org/authors/thomas-mann/books/der-zauberberg-band-i/chapter/3/') },
    note: 'Mann’s wife Katia spent time in a Davos sanatorium in 1912, and his visit there helped seed the novel. He worked on The Magic Mountain over a long period and published it in 1924; the book uses the clinic as a setting for a much larger debate about European culture and time.',
    noteSource: source('Davos Tourism, Thomas Mann and The Magic Mountain', 'https://www.davos.ch/en/information/portrait-image/storybook/thomas-mann-the-magic-mountain')
  },
  'Buddenbrooks (Thomas Mann)': {
    description: 'Across several generations, the Buddenbrook family’s fortunes rise and shift in the mercantile city of Lübeck. Mann follows its members through business, marriage, education, and social change, building an intimate family story into a portrait of a German bourgeois world in transition.',
    quote: { text: '“And—and—what comes next?”', attribution: 'Opening exchange, Chapter I; English translation by H. T. Lowe-Porter', source: source('Project Gutenberg, Buddenbrooks, translated by H. T. Lowe-Porter', 'https://www.gutenberg.org/cache/epub/72961/pg72961-images.html') },
    note: 'Buddenbrooks was Mann’s first novel, published in 1901. Its portrait of a Lübeck merchant family drew on the social world he knew, but the characters and events are fictional. The novel’s growing critical recognition was named in the 1929 Nobel Prize citation.',
    noteSource: source('American National Biography, Thomas Mann', 'https://academic.oup.com/american-national-biography/reference/63042/reference-article-abstract/570471555')
  },
  'Death in Venice (Thomas Mann)': {
    description: 'The disciplined writer Gustav von Aschenbach travels to Venice for a change of scene, where an encounter with a Polish boy unsettles his guarded habits and ideals of artistic control. As the city’s beauty and an unseen danger gather around him, Mann examines desire, aging, self-command, and the stories artists tell themselves.',
    quote: { text: 'Gustav Aschenbach oder von Aschenbach', attribution: 'Opening words of Chapter I; original German', source: source('Project Gutenberg, Der Tod in Venedig', 'https://www.gutenberg.org/cache/epub/12108/pg12108-images.html') },
    note: 'Mann published the novella in 1912. Its opening names Aschenbach through both his private and formal surname, immediately foregrounding the public image and inward life that the story will bring into tension. The German original is quoted here because the catalog entry does not specify an English translation.',
    noteSource: source('Project Gutenberg, Der Tod in Venedig', 'https://www.gutenberg.org/cache/epub/12108/pg12108-images.html')
  }
};

const changed = [];
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = records[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  note.quote = d.quote;
  note.notes = (note.notes || []).filter(n => !['Description context and source', 'Quotation status'].includes(n.label));
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Johann Wolfgang von Goethe'] = {
  born: 'Born 28 August 1749 in Frankfurt am Main · died 22 March 1832 in Weimar.',
  lifeNote: 'Johann Wolfgang von Goethe grew up in Frankfurt, studied law, and became one of the central writers of German literature. From 1775 he lived in Weimar, where he held government and cultural offices, directed the court theatre, and pursued work in literature, art, and natural science. His early success with The Sorrows of Young Werther made him known across Europe; his long friendship and collaboration with Friedrich Schiller helped shape Weimar Classicism. He returned to Faust across much of his life, producing a work that moves from personal drama to history, myth, and philosophical inquiry.',
  funFacts: [
    { kind: 'A writer in government', text: 'Goethe was not solely a poet: after moving to Weimar he held administrative offices in the duchy and took responsibility for cultural institutions, including the court theatre.', source: source('Klassik Stiftung Weimar, Goethe biography', 'https://haab.klassik-stiftung.de/en/glossar/details/goethe') },
    { kind: 'A breakthrough in letters', text: 'The 1774 epistolary novel The Sorrows of Young Werther made Goethe famous across Europe. Its first edition appeared anonymously, although the book-fair catalogue disclosed its authorship.', source: source('Cambridge University Press, The Sorrows of Young Werther', 'https://www.cambridge.org/core/books/abs/goethe-the-sorrows-of-young-werther/sorrows-of-young-werther/C18BC3D38A757C521E32DD5A133ED8F9') },
    { kind: 'Science alongside literature', text: 'Goethe pursued research in fields including botany, geology, and optics. His scientific work grew alongside his literary career and informed his broader interest in how people observe and interpret the natural world.', source: source('Klassik Stiftung Weimar, Goethe biography', 'https://haab.klassik-stiftung.de/en/glossar/details/goethe') }
  ],
  influenceNote: 'Goethe helped shape German writing across lyric poetry, drama, and the novel, while his work also entered European conversations about Romanticism, classicism, science, and the self. Faust became an enduring reference point for later writers and artists reworking questions of knowledge, desire, ambition, and responsibility.',
  signatureTerm: { term: 'Weimar Classicism', summary: 'A literary and cultural movement associated with Goethe and Schiller that joined classical form to modern ethical and artistic questions.', text: 'Goethe’s collaboration with Schiller from 1794 helped define the movement, though each writer retained a distinctive style and intellectual outlook.' }
};

authors['Friedrich Schiller'] = {
  born: 'Born 10 November 1759 in Marbach am Neckar · died 9 May 1805 in Weimar.',
  lifeNote: 'Friedrich Schiller was sent by the Duke of Württemberg to the Karlsschule military academy, where he studied law and medicine before turning to literature. His first major play, The Robbers, brought fame and trouble with the duke; after restrictions on his writing, Schiller fled Württemberg. He later taught history at the University of Jena, wrote historical and philosophical works, and became Goethe’s close friend and collaborator in Weimar. His dramas, including William Tell, made liberty, authority, and moral choice central to German theatre.',
  funFacts: [
    { kind: 'A playwright who fled his employer', text: 'After The Robbers angered Duke Carl Eugen, Schiller was forbidden to write for the stage. He left the duchy in 1782 rather than submit to the restriction.', source: source('Deutsche Biographie, Friedrich Schiller', 'https://www.deutschebiographie.de/personen/friedrich-schiller/') },
    { kind: 'Historian and philosophy professor', text: 'Schiller held a professorship in history at the University of Jena and wrote about aesthetics as well as drama. His intellectual work developed alongside, not after, his literary career.', source: source('Stanford Encyclopedia of Philosophy, Friedrich Schiller', 'https://plato.stanford.edu/archives/win2024/entries/schiller/') },
    { kind: 'A major Weimar collaboration', text: 'Schiller and Goethe developed a close literary friendship from 1794 until Schiller’s death in 1805. Their exchange was a defining part of Weimar Classicism, even as their works remained distinct.', source: source('Deutsche Biographie, Friedrich Schiller', 'https://www.deutschebiographie.de/personen/friedrich-schiller/') }
  ],
  influenceNote: 'Schiller’s plays and essays helped establish German drama as a forum for questions about political authority, individual freedom, and moral responsibility. His collaboration with Goethe shaped Weimar Classicism, while his works continued to influence theatre, philosophy, and debates about liberty.',
  signatureTerm: { term: 'Weimar Classicism', summary: 'A late eighteenth-century German movement that joined classical ideals with contemporary questions about art, ethics, and human freedom.', text: 'Schiller’s dramas give its ideals a political charge, staging the conflict between individual conscience and coercive authority.' }
};

authors['Thomas Mann'] = {
  born: 'Born 6 June 1875 in Lübeck · died 12 August 1955 in Zürich, Switzerland.',
  lifeNote: 'Thomas Mann grew up in Lübeck and became one of the major German-language novelists of the twentieth century. Buddenbrooks, his early family novel, brought him wide recognition and was named in the 1929 Nobel Prize citation. The Magic Mountain and Death in Venice show his recurring interest in art, illness, bourgeois respectability, desire, and the passage of time. After Hitler’s rise, Mann went into exile in 1933; the Nazis revoked his citizenship, and he emigrated to the United States in 1939. From exile he became a prominent public voice against Nazism before returning to Europe after the war.',
  funFacts: [
    { kind: 'The Nobel Prize cited a family novel', text: 'Mann received the 1929 Nobel Prize in Literature principally for Buddenbrooks, which the Academy described as gaining recognition as a classic of contemporary literature.', source: source('ETH Zurich, Thomas Mann Archive', 'https://tma.ethz.ch/en/thomas-mann.leftnav.html') },
    { kind: 'Exile and public opposition', text: 'Mann left Germany in 1933 while abroad on a lecture tour. After the Nazi government revoked his citizenship, he emigrated to the United States in 1939 and used broadcasts and speeches to oppose the regime.', source: source('United States Holocaust Memorial Museum, Thomas Mann', 'https://encyclopedia.ushmm.org/content/en/article/thomas-mann') },
    { kind: 'Davos became a literary setting', text: 'Mann’s visit to a Davos sanatorium in 1912, while his wife Katia was receiving treatment, helped inspire The Magic Mountain. The novel transforms that experience into a broad fictional debate rather than a direct account of Mann’s family.', source: source('Davos Tourism, Thomas Mann and The Magic Mountain', 'https://www.davos.ch/en/information/portrait-image/storybook/thomas-mann-the-magic-mountain') }
  ],
  influenceNote: 'Mann’s novels combine social observation, irony, and philosophical argument to examine the costs of artistic ambition and bourgeois life. His fiction registers Germany’s changing culture across two world wars, while his essays and exile-era broadcasts made him an important public opponent of Nazism.',
  signatureTerm: { term: 'Bildungsroman', summary: 'A novel that follows a young person’s formation through experience and education.', text: 'The Magic Mountain uses Hans Castorp’s prolonged sanatorium stay to test the conventions of a coming-of-age story against illness, political argument, and the altered experience of time.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 22: updated ${changed.length} books and 3 author profiles.`);
