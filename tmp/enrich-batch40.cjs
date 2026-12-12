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
  'The Iliad (Homer)': {
    description: 'The Iliad narrows the vast Trojan War to a crisis among its leaders: Achilles withdraws from battle after a bitter rupture with Agamemnon, and the fortunes of the Greek army begin to turn. Gods and mortals share the poem’s field of action, but its deepest attention falls on honor, grief, rage, and the human cost borne on both sides of the conflict. Its title comes from Ilion, the Greek name for Troy; the poem is not a full account of the war.',
    context: 'The Iliad is an epic of twenty-four books whose central subject is the wrath of Achilles during the Trojan War. The title refers to Ilion (Troy). The poem emerges from an oral epic tradition, and modern scholarship does not treat the historical identity of “Homer” as settled.',
    src: source('Oxford Academic, Homer; Cambridge University Press, Homer: Iliad Book I', 'https://academic.oup.com/reference/62365/reference-article-abstract/554615572?login=false'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator; the poem has many English translations with distinct verse forms and wording.'
  },
  'The Odyssey (Homer)': {
    description: 'After the fall of Troy, Odysseus struggles to reach Ithaca, while his wife Penelope and son Telemachus face uncertainty at home. The poem moves between sea voyages, stories told by the traveler himself, and the waiting household, making the return journey a test of identity, hospitality, loyalty, and the uses of cunning. Its title takes its name from Odysseus, the Greek hero whose homecoming gives the epic its organizing drive.',
    context: 'The Odyssey is a twenty-four-book epic centered on Odysseus’ return to Ithaca after the Trojan War. The Greek concept of nostos (homecoming) is central to its structure and to the poem’s view of identity and belonging. Like the Iliad, it belongs to an oral epic tradition and is traditionally attributed to Homer.',
    src: source('Harvard Center for Hellenic Studies, Homer and Greek Myth; Cambridge University Press, The Odyssey', 'https://chs.harvard.edu/curated-article/gregory-nagy-homer-and-greek-myth/'),
    quote: { text: 'Tell me about a complicated man.', attribution: 'Emily Wilson translation (2017), opening line', source: source('Associated Press on Wilson’s translation', 'https://apnews.com/article/a05084e4753528dff13766703161d24d') },
    pending: null
  },
  'Oedipus Rex (Sophocles)': {
    description: 'A plague afflicts Thebes, and King Oedipus vows to discover what lies behind the city’s crisis. As he questions witnesses and pursues an earlier crime, the search for a public answer turns into a test of authority, evidence, and the limits of human knowledge. The title is often translated as Oedipus the King; “Rex” is the Latin form familiar from the play’s long reception in translation.',
    context: 'Oedipus Rex, also titled Oedipus the King or Oedipus Tyrannus, is one of seven Sophoclean plays that survive complete. Its tightly focused investigation of a crisis in Thebes made it a central example in ancient and modern discussions of tragedy, dramatic irony, and how much a person can know about himself.',
    src: source('Oxford Bibliographies in Classics, Sophocles’ Oedipus the King', 'https://academic.oup.com/reference/62365/reference-article-abstract/554625311?login=false'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator. Both title and dialogue wording vary among translations.'
  },
  'Antigone (Sophocles)': {
    description: 'After a civil conflict in Thebes, Antigone confronts a royal decree that denies burial to one of her brothers. Her decision places family duty and religious obligation against the demands of the new ruler, Creon, turning a dispute over a body into a struggle over who may define justice. The play’s title names the person at its center, but its debate has kept generations of readers asking what law can demand and where its authority ends.',
    context: 'Sophocles’ Antigone is a tragedy about kinship, civic authority, and obligations to the dead. The central conflict between Antigone and Creon has been read as a clash between household and state, and as a test of unwritten duties against political law. Although its story belongs to the Theban mythic cycle, it is not part of a connected trilogy with the other Sophoclean Theban plays.',
    src: source('Oxford Bibliographies in Classics, Sophocles’ Antigone', 'https://academic.oup.com/reference/62365/reference-article-abstract/554626799'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator; the play is frequently retitled and retranslated.'
  },
  'Medea (Euripides)': {
    description: 'In Corinth, Medea faces the loss of her place in the city after Jason turns toward a new royal marriage. The play follows her as she argues for time, weighs the dangers closing around her, and refuses to be treated as a powerless outsider. Euripides places a foreign woman’s intelligence and anger at the center of the stage, unsettling familiar ideas about marriage, status, and who is allowed to speak.',
    context: 'Euripides’ Medea unfolds over the final day before Medea is to be exiled from Corinth. The surviving play is an early and influential version of the myth’s Corinthian episode; scholarship notes that some elements of the familiar story may reflect Euripides’ own dramatic choices rather than an uncontested older tradition.',
    src: source('Cambridge University Press, Medea; Review of Politics, Medea the Refugee', 'https://www.cambridge.org/core/books/abs/an-introduction-to-greek-tragedy/medea/DB32E8715F75F6629B52E34FE7D09757'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator; modern translations differ in diction, meter, and lineation.'
  },
  'The Bacchae (Euripides)': {
    description: 'A stranger arrives in Thebes to establish the worship of Dionysus, while the young ruler Pentheus tries to contain a religious force he considers dangerous. The play draws the city toward the mountains and into a collision between civic control, ecstatic worship, family ties, and divine power. Its title, Bakkhai in Greek, refers to the female followers of Dionysus who form its chorus and give the drama its unsettling collective voice.',
    context: 'The Bacchae is unusual among surviving Greek tragedies because Dionysus is both a major character and the focus of the play. Euripides sets the god’s arrival and the establishment of his cult in Greece against Pentheus’ attempt to resist it; the chorus of Bacchae is integral to the action, not simply a commentator at its edge.',
    src: source('University College London, Euripides’ Bacchae Study Guide', 'https://www.ucl.ac.uk/arts-humanities/classics/events/classical-play/past-productions/euripides-bacchae-study-guide'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator; translations vary in how they render the play’s lyric passages and title.'
  },
  'The Republic (Plato)': {
    description: 'In a long conversation led by Socrates, a group of Athenians asks what justice is and whether a just life is better than an unjust one. The dialogue builds an imagined city as a way to examine the order of the individual soul, then tests what education, political power, and philosophy can contribute to a good society. The English title comes through Latin; Plato’s Greek title, Politeia, is closer to a constitution or account of civic order.',
    context: 'Plato’s Republic is a Socratic dialogue that links the justice of a city to the justice of an individual soul. Its argument ranges from education and political institutions to the philosopher’s role and the limitations of imperfect regimes.',
    src: source('Stanford Encyclopedia of Philosophy, Ancient Political Philosophy', 'https://plato.stanford.edu/entries/ancient-political/'),
    titleNote: { text: 'Plato’s Greek title is Politeia, a broad term for civic order or constitution. “Republic” is the conventional English title inherited through Latin usage, and can suggest a narrower modern form of government than Plato’s original title.', source: source('Princeton University, Plato’s Politeia', 'https://collaborate.princeton.edu/en/publications/introduction-94/') },
    pending: 'Quotation pending: the catalog does not identify an English edition or translator; the dialogue has multiple complete translations with different terminology.'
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
    record.quote = item.quote || null;
    record.notes = (record.notes || []).filter(note => !['Description context and source', 'Quotation status'].includes(note.label));
    record.notes.unshift({ label: 'Description context and source', text: item.context, source: item.src });
    if (item.titleNote) record.titleNote = item.titleNote;
    if (item.pending) record.notes.push({ label: 'Quotation status', text: item.pending });
    updated++;
  }
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);

authors['Homer'] = {
  born: 'An ancient Greek poet or poetic tradition; dates and biography are not securely known.',
  lifeNote: 'Homer is the traditional name attached to the Iliad and the Odyssey, two of the earliest surviving Greek epics. Ancient writers disagreed about the poet’s origins, and modern scholarship has not established a secure biography or resolved every question about how the poems took shape. Both works emerge from a long oral tradition of performance, formulaic language, and inherited myth. The Iliad follows a short, decisive stretch of the Trojan War; the Odyssey reshapes the homecoming story into an epic of travel, recognition, and return.',
  funFacts: [
    { kind: 'A name with an unresolved history', text: '“Homer” is the traditional authorial name for the Iliad and the Odyssey, but ancient and modern readers have debated whether one poet composed both poems and how the oral tradition shaped their surviving forms.', source: source('Oxford Academic, Homer', 'https://academic.oup.com/reference/62365/reference-article-abstract/554615572?login=false') },
    { kind: 'Long poems built from oral traditions', text: 'The Homeric epics preserve features of oral poetry, including recurring formulas and scenes that could support performance and composition.', source: source('Harvard Center for Hellenic Studies, Homer and Greek Myth', 'https://chs.harvard.edu/curated-article/gregory-nagy-homer-and-greek-myth/') },
    { kind: 'Two epics with distinct engines', text: 'The Iliad is organized around Achilles’ wrath during the Trojan War, while the Odyssey follows Odysseus’ nostos, or homecoming, to Ithaca.', source: source('Oxford Academic, Homer; Harvard Center for Hellenic Studies, Homer and Greek Myth', 'https://academic.oup.com/reference/62365/reference-article-abstract/554615572?login=false') }
  ],
  influenceNote: 'The Homeric epics became foundational works for Greek education, art, drama, and later European literature. Their language, characters, and questions about war, hospitality, honor, grief, and homecoming have been reinterpreted for millennia; the tradition itself remains central to the study of oral poetry.',
  signatureTerm: { term: 'Oral epic', summary: 'A long narrative poem shaped within a culture of performance and inherited verbal patterns.', text: 'The Homeric poems combine recognizable repeated structures with intricate characterization and large-scale narrative design, preserving the creative resources of oral song.' }
};

authors['Sophocles'] = {
  born: 'Born around 496 BCE at Colonus near Athens · died around 406 BCE in Athens.',
  lifeNote: 'Sophocles was an Athenian tragedian of the fifth century BCE and one of the three major Greek playwrights whose works survive. He wrote more than 120 plays, but only seven tragedies remain complete. His career unfolded during Athens’ classical period, when drama was a public art performed at civic and religious festivals. In plays such as Antigone and Oedipus Rex, he gives conflicts between family, civic authority, divine obligation, and human knowledge a lasting theatrical form.',
  funFacts: [
    { kind: 'A large lost body of work', text: 'Ancient sources attribute more than 120 plays to Sophocles, but only seven have survived complete.', source: source('Oxford Academic, Sophocles’ Fragments', 'https://academic.oup.com/reference/62365/reference-article-abstract/554627873') },
    { kind: 'A celebrated festival debut', text: 'Athenian records and later accounts associate Sophocles’ first victory in the City Dionysia with a competition against Aeschylus in 468 BCE; details of ancient theatrical history are sometimes uncertain.', source: source('University of Toronto, Jackson Bibliography: Sophocles', 'https://jacksonbibliography.library.utoronto.ca/author/details/sophocles/13357') },
    { kind: 'The Theban plays are not a trilogy', text: 'Antigone was probably the earliest of Sophocles’ three surviving plays about the house of Oedipus, even though its events occur later in the mythic family history.', source: source('Oxford Bibliographies in Classics, Sophocles’ Antigone', 'https://academic.oup.com/reference/62365/reference-article-abstract/554626799') }
  ],
  influenceNote: 'Sophocles helped shape the form and reach of Greek tragedy. His plays remain central to theatre and philosophy because they make civic and familial obligations collide without reducing human choices to easy answers; Antigone and Oedipus Rex have been repeatedly staged and reinterpreted across cultures.',
  signatureTerm: { term: 'Sophoclean tragedy', summary: 'Drama in which human decisions unfold within moral and divine orders that characters cannot fully see.', text: 'Sophocles’ plays give opposing characters strong, intelligible claims, then expose the limits of any single person’s understanding or authority.' }
};

authors['Euripides'] = {
  born: 'Born around 480 BCE (the precise date and place are uncertain) · died around 406 BCE in Macedonia.',
  lifeNote: 'Euripides was an Athenian tragedian whose plays brought myth into close contact with the pressures of everyday life, war, gender, exile, and religious power. Ancient biographies are late and sometimes legendary, so details of his birth and personal life are uncertain. He wrote more than ninety plays according to ancient records; nineteen are transmitted under his name, including the satyr play Cyclops, though the attribution of Rhesus is disputed. In his final years he left Athens for the court of King Archelaus in Macedonia. His drama remains striking for its psychologically intense characters and willingness to place outsiders at the center.',
  funFacts: [
    { kind: 'A dramatic form with many losses', text: 'Ancient sources attribute 92 tragedies to Euripides. Nineteen plays survive in the manuscript tradition, although the authorship of Rhesus is disputed.', source: source('Durham University, Euripides: A Guide to Selected Sources; Corpus Dramaticum, Euripides', 'https://livingpoets.awh.durham.ac.uk/w/index.php/Euripides%3A_A_Guide_to_Selected_Sources') },
    { kind: 'His final years outside Athens', text: 'Ancient biographical traditions place Euripides at the Macedonian court of King Archelaus near the end of his life; some colorful stories about his death are not secure historical evidence.', source: source('Corpus Dramaticum, Euripides', 'https://corpusdramaticum.com/en/playwrights/euripides.html') },
    { kind: 'The Bacchae gives the god a leading role', text: 'The Bacchae is distinctive among surviving tragedies because Dionysus is not merely discussed or invoked; he appears as a central character in the dramatic action.', source: source('University College London, Euripides’ Bacchae Study Guide', 'https://www.ucl.ac.uk/arts-humanities/classics/events/classical-play/past-productions/euripides-bacchae-study-guide') }
  ],
  influenceNote: 'Euripides transformed Greek tragedy through restless experimentation with myth, theatrical structure, and the inner lives of characters. His plays have shaped later drama and continue to provoke debate about gender, war, religion, and the boundary between human and divine power.',
  signatureTerm: { term: 'Psychological tragedy', summary: 'Drama that makes motives, emotional conflict, and social position central to the tragic action.', text: 'Euripides’ characters can argue with eloquence and self-awareness while remaining divided against themselves, bringing difficult moral questions into the action of the play.' }
};

authors['Plato'] = {
  born: 'Born around 428/427 BCE in Athens · died around 348/347 BCE in Athens.',
  lifeNote: 'Plato was an Athenian philosopher whose dialogues became foundational texts in Western philosophy. A student of Socrates and later teacher of Aristotle, he wrote on knowledge, ethics, politics, education, art, and the nature of reality. Ancient accounts place the founding of his Academy in Athens in the fourth century BCE. In the Republic, Socrates leads a discussion of justice that moves between the structure of a city and the order of an individual soul; its dialogic form leaves readers to examine the arguments rather than receive a single treatise-style answer.',
  funFacts: [
    { kind: 'A dialogue rather than a treatise', text: 'Plato presents most of his philosophy as conversations, often with Socrates as the leading questioner; the Republic is among the dialogues that link ethics to political order.', source: source('Stanford Encyclopedia of Philosophy, Plato; Plato’s Ethics and Politics in The Republic', 'https://plato.stanford.edu/entries/plato/') },
    { kind: 'Student of Socrates, teacher of Aristotle', text: 'Plato’s life and writing connect two major figures of ancient philosophy: he studied with Socrates and later taught Aristotle.', source: source('Encyclopaedia Britannica, Plato', 'https://www.britannica.com/biography/Plato') },
    { kind: 'The Academy became a lasting model', text: 'Plato founded a school of philosophy in Athens known as the Academy, which became an influential center for study and discussion.', source: source('Encyclopaedia Britannica, Plato', 'https://www.britannica.com/biography/Plato') }
  ],
  influenceNote: 'Plato is among the most influential philosophers in history. His dialogues shaped metaphysics, ethics, political philosophy, education, and theology, while their literary form made philosophical argument a dramatic exchange that still invites disagreement and interpretation.',
  signatureTerm: { term: 'Philosophical dialogue', summary: 'An inquiry staged as conversation, where questions and counterarguments expose assumptions.', text: 'Plato’s dialogue form asks readers to follow reasoning as it develops, and to judge how much the speakers have actually established.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
