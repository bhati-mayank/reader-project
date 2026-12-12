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
  'The Forbidden Forest (Mircea Eliade)': {
    description: 'In 1930s Bucharest, Ștefan Viziru is caught between the life he has and an elusive encounter in a childhood forest that seems to offer another order of time. As war and political upheaval reshape Europe, his search for Ileana becomes a story of longing, memory, and the desire to escape history’s violence. The Romanian title, *Noaptea de Sânziene* (“The Night of the Sânziene”), refers to a midsummer night in Romanian folklore; the English title comes through the French title *Forêt interdite* (“The Forbidden Forest”).',
    context: 'Eliade’s novel was first published in French in 1955 as *Forêt interdite* and later in Romanian as *Noaptea de Sânziene*. The English translation is by Mac Linscott Ricketts and Mary Park Stevenson. The story ranges across Romania and other European settings in the years surrounding the Second World War, and its spiritual and mythic dimensions are part of the fiction’s design.',
    src: source('EBSCO, The Forbidden Forest: Analysis of Major Characters; University of Chicago Library, Eliade Papers', 'https://www.ebsco.com/research-starters/literature-and-writing/forbidden-forest-analysis-major-characters/'),
    fact: 'The novel took Eliade years to compose and revise, and its publication history crosses languages: the French version appeared in 1955, followed by the Romanian version in 1971.',
    factSrc: source('Revista de Istorie și Teorie Literară, “Noaptea de Sânziene: A Chronology of the Novel’s Writing”', 'https://ritl.ro/noaptea-de-sanziene-o-cronologie-a-scrierii-romanului/'),
    pending: 'Quotation pending: the English translation is by Mac Linscott Ricketts and Mary Park Stevenson, but no edition or page is identified in the catalog.'
  },
  'Rhinoceros (Eugène Ionesco)': {
    description: 'In a provincial French town, people begin turning into rhinoceroses, and the transformation spreads until conformity seems easier than remaining oneself. Bérenger, an unheroic and uncertain man, watches friends and colleagues disappear into the new collective identity and must decide what resistance can mean. Ionesco makes the metamorphosis comic, frightening, and deliberately hard to reduce to one political allegory; the play asks how ordinary people surrender their judgment to a crowd.',
    context: 'Ionesco’s French-language play *Rhinocéros* premiered in 1959. It belongs to the avant-garde theatre associated with the Theatre of the Absurd, where grotesque or illogical events expose the instability of ordinary social behavior. Ionesco described the play’s starting point as the experience of seeing people conform in groups.',
    src: source('American Repertory Theater, Rhinoceros Digital Program; Académie française, Eugène Ionesco', 'https://americanrepertorytheater.org/rhinoceros-digital-program/'),
    fact: 'Ionesco called the play’s starting point “the zoo my play Rhinoceros came from,” linking its mass transformation to his observation of group conformity.',
    factSrc: source('American Repertory Theater, Rhinoceros Digital Program', 'https://americanrepertorytheater.org/rhinoceros-digital-program/'),
    pending: 'Quotation pending: identify the English translation before quoting; the play exists in multiple translations and performance adaptations.'
  },
  'The Hunger Angel (Herta Müller)': {
    description: 'Seventeen-year-old Leo Auberg is deported from Romania to a Soviet labor camp, where hunger becomes the organizing fact of each day. Told through fragments, recurring objects, and compressed images, the novel follows the mental habits that help a person endure forced labor and isolation. Its German title, *Atemschaukel*, literally suggests a “breath swing”; the English title *The Hunger Angel* names the figure Leo invents to give hunger a presence he can recognize and contend with.',
    context: 'Published in German in 2009 as *Atemschaukel*, the novel draws on the deportation of German-speaking Romanians to Soviet labor camps after the Second World War. Müller developed it from conversations and research with poet Oskar Pastior, a survivor of forced labor deportation who died before their planned collaboration; the English translation is by Philip Boehm.',
    src: source('Macmillan, The Hunger Angel; Nobel Prize, Herta Müller biobibliography', 'https://us.macmillan.com/books/9780805095463/thehungerangel/'),
    fact: 'Müller planned the book with poet Oskar Pastior, whose testimony and experience informed it; he died before the project could be completed together.',
    factSrc: source('Dublin Review of Books, The Hunger Angel; Nobel Prize, Herta Müller biobibliography', 'https://drb.ie/article/the-hunger-angel/'),
    pending: 'Quotation pending: the English translation is by Philip Boehm, but the catalog does not identify an edition or page.'
  },
  'The Bridge on the Drina (Ivo Andrić)': {
    description: 'Centered on a stone bridge in Višegrad, Andrić’s novel follows the town and its inhabitants across several centuries of Ottoman and Austro-Hungarian rule. Weddings, trade, rumor, conflict, and ordinary routines gather around the crossing, so the bridge becomes both a practical meeting place and a witness to the changing powers that shape local life. The novel’s structure is deliberately wider than a single protagonist’s story: continuity belongs to the town and its built landscape, while individual lives pass through it.',
    context: 'First published in 1945 as *Na Drini ćuprija*, the novel uses the Mehmed Paša Sokolović Bridge as its organizing center and traces the history of Višegrad from the late sixteenth century to the beginning of the First World War. Andrić received the 1961 Nobel Prize in Literature for the epic force with which he shaped themes and destinies from his country’s history.',
    src: source('Ivo Andrić Foundation, Novels; University of Chicago Press, The Bridge on the Drina', 'https://ivoandric.org.rs/english/works/novels'),
    fact: 'The novel’s central bridge is a real Ottoman-era structure in Višegrad; the Ivo Andrić Foundation describes the work as a chronicle of the town focused on that crossing.',
    factSrc: source('Ivo Andrić Foundation, Novels', 'https://ivoandric.org.rs/english/works/novels'),
    pending: 'Quotation pending: identify the English edition and translator before quoting; wording and pagination vary across editions.'
  },
  'A Tomb for Boris Davidovich (Danilo Kiš)': {
    description: 'This cycle of seven linked stories enters the world of revolutionary movements, prisons, and political purges through the lives of people caught in systems that turn belief into evidence against them. Kiš combines documentary textures, historical detail, and invention, making readers question how an archive can record a person—and how states can rewrite one. The subtitle, “Seven Chapters of a Common Story,” signals the collection’s shared historical field rather than a single continuous plot.',
    context: 'Published in Serbo-Croatian in 1976, *A Tomb for Boris Davidovich* is a cycle of seven stories about political terror and the machinery of state power. It brought Kiš both international recognition and a hostile controversy in Yugoslavia, where critics accused him of plagiarism; he responded in a polemic defending the book’s use of historical sources and literary transformation.',
    src: source('Jewish Museum of Serbia, Danilo Kiš; CAPONEU, “A Tomb for Boris Davidovich”', 'https://www.jsmuseum.org/en/person/danilo-kis/'),
    fact: 'The book’s publication provoked a high-profile plagiarism controversy in Belgrade; Kiš answered it in *The Anatomy Lesson*, a polemic about historical sources, quotation, and literary form.',
    factSrc: source('Jewish Museum of Serbia, Danilo Kiš', 'https://www.jsmuseum.org/en/person/danilo-kis/'),
    pending: 'Quotation pending: English editions differ in translation and paratext; verify the collection edition before selecting a passage.'
  },
  'Death and the Dervish (Meša Selimović)': {
    description: 'Ahmed Nuruddin, a dervish in eighteenth-century Sarajevo, finds his inward discipline shaken when his brother is arrested by the Ottoman authorities. His attempt to learn what has happened draws him into the very structures of power he once observed from a distance, and the novel follows the change in his moral language as closely as the search itself. Framed as a written testament, the story turns private confession into an inquiry about faith, justice, fear, and complicity.',
    context: 'Published in 1966 as *Derviš i smrt*, Selimović’s novel is set in Ottoman-era Bosnia and narrated by Sheikh Ahmed Nuruddin. The Northwestern University Press English edition is translated by Bogdan Rakić and Stephen M. Dickey.',
    src: source('Northwestern University Press, Death and the Dervish; Atlas Znanja, Death and the Dervish', 'https://nupress.northwestern.edu/9780810112971/death-and-the-dervish/'),
    fact: 'The English edition foregrounds the novel’s unusual form: Nuruddin narrates his account as an elaborate final testament, repeatedly turning the story back toward questions about his own choices.',
    factSrc: source('Northwestern University Press, Death and the Dervish', 'https://nupress.northwestern.edu/9780810112971/death-and-the-dervish/'),
    pending: 'Quotation pending: the catalog does not identify a translation; the Northwestern edition names Bogdan Rakić and Stephen M. Dickey as translators.'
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
authors['Mircea Eliade'] = {
  born: 'Born 9 March 1907 in Bucharest, Romania · died 22 April 1986 in Chicago, United States.',
  lifeNote: 'Mircea Eliade was a Romanian historian of religions, novelist, and professor whose comparative studies of myth, ritual, and sacred experience became highly influential. His early intellectual formation included study in India with the philosopher Surendranath Dasgupta, and he later taught at the University of Chicago, where he helped shape the modern academic study of religion. Eliade also wrote fiction, including *The Forbidden Forest*, while in exile after the Second World War. His legacy is deeply contested: archival and scholarly work documents his support for Romanian far-right nationalism and his connections to the Legionary movement, alongside the lasting influence of his scholarship and literary work. These parts of his record should be read together rather than treating his scholarship as politically detached.',
  funFacts: [
    { kind: 'A period of study in India', text: 'Eliade traveled to India to study Sanskrit and Indian philosophy with Surendranath Dasgupta, an experience that shaped his later comparative work on religion.', source: source('University of Chicago Library, Guide to the Mircea Eliade Papers', 'https://www.lib.uchicago.edu/e/scrc/findingaids/view.php?eadid=ICU.SPCL.ELIADEM') },
    { kind: 'Scholarship and fiction in parallel', text: 'Eliade wrote novels as well as scholarship on religion; his own archive includes manuscripts, correspondence, and materials from both parts of his career.', source: source('American National Biography, Mircea Eliade; University of Chicago Library, Eliade Papers', 'https://academic.oup.com/american-national-biography/reference/63042/reference-article-abstract/570367038') },
    { kind: 'A contested political record', text: 'The University of Chicago’s archival guide notes Eliade’s support for Nae Ionescu, who was involved in the Legion of the Archangel, and the continuing scholarly debate about Eliade’s political commitments and antisemitism.', source: source('University of Chicago Library, Guide to the Mircea Eliade Papers', 'https://www.lib.uchicago.edu/e/scrc/findingaids/view.php?eadid=ICU.SPCL.ELIADEM') }
  ],
  factSources: [source('University of Chicago Library, Guide to the Mircea Eliade Papers', 'https://www.lib.uchicago.edu/e/scrc/findingaids/view.php?eadid=ICU.SPCL.ELIADEM'), source('American National Biography, Mircea Eliade', 'https://academic.oup.com/american-national-biography/reference/63042/reference-article-abstract/570367038')],
  influenceNote: 'Eliade’s books on myth, ritual, and sacred time helped establish comparative religion as a major field of study, and his fiction carries related concerns into narrative form. His standing remains debated because of his far-right political associations and antisemitic writings; responsible accounts of his influence acknowledge both his scholarly reach and the ethical and historical questions raised by that record.',
  signatureTerm: { term: 'Sacred and profane', summary: 'A distinction between ordinary, everyday space and places or moments experienced as charged with sacred significance.', text: 'Eliade used this distinction to analyze how ritual, myth, and symbol organize human experience, though scholars have challenged the universal claims he drew from it.' }
};
authors['Eugène Ionesco'] = {
  born: 'Born 26 November 1909 in Slatina, Romania · died 28 March 1994 in Paris, France.',
  lifeNote: 'Eugène Ionesco was a French-language playwright born in Romania to a Romanian father and a French mother. He spent his early childhood in France, returned to Romania as a boy, studied French literature at the University of Bucharest, and settled permanently in France during the Second World War. His early “anti-plays,” especially *The Bald Soprano*, helped remake postwar theatre through broken dialogue, circular routines, and comic disruptions of ordinary logic. *Rhinoceros* brought those experiments into a more sustained political fable about the attraction of conformity and the difficulty of preserving independent judgment. Ionesco was elected to the Académie française in 1970.',
  funFacts: [
    { kind: 'A life between French and Romanian', text: 'Ionesco spent his childhood in both France and Romania and wrote most of his major plays in French after settling permanently in France.', source: source('Académie française, Eugène Ionesco', 'https://www.academie-francaise.fr/les-immortels/eugene-ionesco') },
    { kind: 'The “anti-play” opened a new path', text: 'Ionesco subtitled *The Bald Soprano* an “anti-play”; its premiere in 1950 helped establish his reputation as a leading experimental dramatist.', source: source('American Repertory Theater, Eugène Ionesco biography', 'https://americanrepertorytheater.org/bio/eugene-ionesco/') },
    { kind: 'Elected to the Académie française', text: 'In 1970 Ionesco became one of the first playwrights associated with the avant-garde to be elected to the Académie française.', source: source('Académie française, Eugène Ionesco', 'https://www.academie-francaise.fr/les-immortels/eugene-ionesco') }
  ],
  factSources: [source('Académie française, Eugène Ionesco', 'https://www.academie-francaise.fr/les-immortels/eugene-ionesco'), source('American Repertory Theater, Eugène Ionesco biography', 'https://americanrepertorytheater.org/bio/eugene-ionesco/')],
  influenceNote: 'Ionesco helped define the Theatre of the Absurd, changing how postwar playwrights used language, repetition, and illogical action to show the pressures of mass society. His plays continue to be staged because their comedy does not resolve the political and existential unease beneath it.',
  signatureTerm: { term: 'Anti-play', summary: 'A theatrical form that unsettles conventional plot and dialogue to expose how fragile familiar language and behavior can be.', text: 'Ionesco’s stage worlds begin with recognizable routines, then repeat and distort them until the routine itself becomes strange and coercive.' }
};
authors['Herta Müller'] = {
  born: 'Born 17 August 1953 in Nitzkydorf, Banat, Romania.',
  lifeNote: 'Herta Müller was born into Romania’s German-speaking Banat community and writes in German about the pressures of dictatorship, minority life, fear, and displacement. After studying German and Romanian literature in Timișoara, she worked as a translator at a factory and was dismissed after refusing to cooperate with the Securitate, Romania’s secret police. Her early work faced censorship; surveillance and harassment continued until she emigrated to West Germany in 1987. In *The Hunger Angel*, she turns to the postwar deportation of German Romanians to Soviet labor camps, drawing on the testimony of poet Oskar Pastior and on her mother’s experience. Müller received the 2009 Nobel Prize in Literature for work that depicts the dispossessed with poetic concentration and frankness.',
  funFacts: [
    { kind: 'Dismissed for refusing to inform', text: 'Müller was fired from her factory translator job after refusing to become an informant for the Securitate and was subsequently subjected to surveillance and harassment.', source: source('Nobel Prize, Herta Müller biobibliography', 'https://www.nobelprize.org/uploads/2018/06/bio-bibl-4.pdf') },
    { kind: 'Part of a dissident writers’ circle', text: 'While a student in Timișoara, Müller was associated with Aktionsgruppe Banat, a circle of German-speaking writers who opposed the Ceaușescu dictatorship and censorship.', source: source('Nobel Prize, Herta Müller biobibliography', 'https://www.nobelprize.org/uploads/2018/06/bio-bibl-4.pdf') },
    { kind: 'Nobel recognition for a distinctive voice', text: 'The 2009 Nobel citation praised the combination of poetic concentration and frank prose in her depictions of dispossession.', source: source('Nobel Prize, Herta Müller', 'https://www.nobelprize.org/prizes/literature/2009/summary/') }
  ],
  factSources: [source('Nobel Prize, Herta Müller biobibliography', 'https://www.nobelprize.org/uploads/2018/06/bio-bibl-4.pdf'), source('DAAD, Herta Müller', 'https://www.daad.de/en/alumni/gallery/portrait/herta-mueller/')],
  influenceNote: 'Müller is a major European writer of dictatorship, displacement, and the vulnerability of ordinary people under surveillance. Her compressed, image-rich prose turns everyday objects and speech into records of fear, making her work central to discussions of memory, minority identity, and the ethics of bearing witness.',
  signatureTerm: { term: 'Poetic compression', summary: 'A prose style that uses concrete images and short, sharply charged language to carry emotional and political pressure.', text: 'Müller’s objects and metaphors are never decorative: they become ways to register what cannot be said openly under fear.' }
};
authors['Ivo Andrić'] = {
  born: 'Born 9 October 1892 in Dolac, Bosnia and Herzegovina · died 13 March 1975 in Belgrade, Yugoslavia.',
  lifeNote: 'Ivo Andrić was a Yugoslav novelist, short-story writer, diplomat, and Nobel laureate whose fiction repeatedly returns to Bosnia’s layered histories. Born in Bosnia during Austro-Hungarian rule, he spent part of his childhood in Višegrad, where the bridge that anchors his best-known novel stood at the center of local life. He studied at several European universities and entered the diplomatic service of the Kingdom of Yugoslavia, serving in posts across Europe before the Second World War. During the war he lived in occupied Belgrade and wrote the novels that would become his major works. In 1961 he received the Nobel Prize in Literature for the epic force with which he shaped motifs and destinies from his country’s history.',
  funFacts: [
    { kind: 'Childhood in Višegrad', text: 'After his father’s early death, Andrić was raised for a time by relatives in Višegrad, the Bosnian town whose bridge later became the center of his most famous novel.', source: source('Ivo Andrić Foundation, Biography', 'https://ivoandric.org.rs/english/biography') },
    { kind: 'Diplomat and novelist', text: 'Andrić served in the Yugoslav diplomatic corps in several European cities while building a literary career that included poems, stories, novels, and reflective prose.', source: source('Ivo Andrić Foundation, Biography', 'https://ivoandric.org.rs/english/biography') },
    { kind: 'The 1961 Nobel Prize', text: 'The Nobel committee honored the epic force with which Andrić shaped motifs and fates from the history of his country.', source: source('Ivo Andrić Foundation, Biography', 'https://ivoandric.org.rs/english/biography') }
  ],
  factSources: [source('Ivo Andrić Foundation, Biography', 'https://ivoandric.org.rs/english/biography'), source('Ivo Andrić Foundation, Novels', 'https://ivoandric.org.rs/english/works/novels')],
  influenceNote: 'Andrić is one of the most internationally recognized writers from the former Yugoslavia. His fiction gives Bosnia’s Ottoman, Habsburg, and modern histories a durable narrative form, often using the lives of ordinary townspeople to show how political change is experienced across generations.',
  signatureTerm: { term: 'Historical chronicle', summary: 'A narrative that follows a place and its community across successive periods rather than centering one hero.', text: 'In Andrić’s fiction, public history is made visible through streets, bridges, households, and the lives that gather around them.' }
};
authors['Danilo Kiš'] = {
  born: 'Born 22 February 1935 in Subotica, Yugoslavia · died 15 October 1989 in Paris, France.',
  lifeNote: 'Danilo Kiš was a Yugoslav writer, essayist, and translator whose work draws on a multilingual Central European upbringing and the violence of the Second World War. His father, a Hungarian-speaking Jewish railway inspector, was deported and murdered at Auschwitz; Kiš and his mother survived and spent part of the war in Montenegro. Writing in Serbian, he moved among fiction, memoir, essays, and translation, blending documentary material with invention to test how memory and official history are made. *A Tomb for Boris Davidovich* made him internationally known and triggered a fierce plagiarism controversy in Yugoslavia, which he answered in *The Anatomy Lesson*. Kiš’s work remains influential for its formal precision and its attention to the political uses of archives and testimony.',
  funFacts: [
    { kind: 'A multilingual childhood', text: 'Kiš grew up with Hungarian and Serbo-Croatian in his family and later translated Hungarian, Russian, and French writing into Serbo-Croatian.', source: source('Jewish Museum of Serbia, Danilo Kiš', 'https://www.jsmuseum.org/en/person/danilo-kis/') },
    { kind: 'Fiction built from archival forms', text: 'Kiš combined historical sources, documents, and invention in works such as *A Tomb for Boris Davidovich*, questioning how records can both preserve and distort lives.', source: source('Jewish Museum of Serbia, Danilo Kiš; Northwestern University Press, The Encyclopedia of the Dead', 'https://www.jsmuseum.org/en/person/danilo-kis/') },
    { kind: 'A controversy answered in book form', text: 'After accusations of plagiarism over *A Tomb for Boris Davidovich*, Kiš published *The Anatomy Lesson*, a literary polemic about sources, citation, and the politics of accusation.', source: source('Jewish Museum of Serbia, Danilo Kiš', 'https://www.jsmuseum.org/en/person/danilo-kis/') }
  ],
  factSources: [source('Jewish Museum of Serbia, Danilo Kiš', 'https://www.jsmuseum.org/en/person/danilo-kis/'), source('Jewish Virtual Library, Danilo Kiš', 'https://jewishvirtuallibrary.org/ki-x0161-danilo')],
  influenceNote: 'Kiš is a major postwar European writer whose formally inventive fiction examines totalitarian power, Jewish history, exile, and the fragility of memory. His combination of archival texture and literary invention has influenced writers and scholars interested in documentary fiction and the ethics of representation.',
  signatureTerm: { term: 'Documentary fiction', summary: 'Fiction that borrows the forms and authority of documents while exposing how records are selected and shaped.', text: 'Kiš makes the reader feel the pull of historical evidence, then asks who assembled it, what it leaves out, and how it can be turned into a weapon.' }
};
authors['Meša Selimović'] = {
  born: 'Born 26 April 1910 in Tuzla, Bosnia and Herzegovina · died 11 July 1982 in Belgrade, Yugoslavia.',
  lifeNote: 'Meša Selimović was a Bosnian-born Yugoslav novelist who wrote in Serbo-Croatian and became one of the major prose writers of the postwar Yugoslav period. He studied literature in Belgrade and taught in Tuzla before joining the Partisans during the Second World War. After the war he worked in cultural and publishing institutions, eventually settling in Belgrade. His two best-known novels, *Death and the Dervish* and *The Fortress*, set intimate moral crises in Ottoman Bosnia and use historical distance to examine faith, political power, fear, and the individual’s relation to society. Selimović’s literary and cultural identity has been described in Bosnian and Serbian traditions; his work is part of the shared, contested literary history of the region.',
  funFacts: [
    { kind: 'A postwar literary leader', text: 'Selimović held prominent roles in Yugoslav cultural life, including leadership in writers’ organizations and membership in the academies of Bosnia and Herzegovina and Serbia.', source: source('City of Tuzla Tourist Board, Centennial of Meša Selimović’s Birth', 'https://tztz.ba/en/centennial-of-mesa-selimovics-birth/') },
    { kind: 'History as a lens on conscience', text: 'By setting his best-known novels in Ottoman Bosnia, Selimović could examine contemporary questions of authority, conscience, and community through historical settings.', source: source('Northwestern University Press, Death and the Dervish; Hrvatska enciklopedija, Meša Selimović', 'https://nupress.northwestern.edu/9780810112971/death-and-the-dervish/') },
    { kind: 'A shared but contested literary inheritance', text: 'Selimović’s work is claimed and read in both Bosnian and Serbian literary histories, reflecting the region’s intertwined languages and national traditions.', source: source('Hrvatska enciklopedija, Meša Selimović', 'https://enciklopedija.hr/clanak/selimovic-mesa') }
  ],
  factSources: [source('City of Tuzla Tourist Board, Centennial of Meša Selimović’s Birth', 'https://tztz.ba/en/centennial-of-mesa-selimovics-birth/'), source('Hrvatska enciklopedija, Meša Selimović', 'https://enciklopedija.hr/clanak/selimovic-mesa')],
  influenceNote: 'Selimović is a central figure in twentieth-century South Slavic literature. His major novels bring theological and philosophical questions into contact with the institutions and daily pressures of political life, and their interior narrators have invited comparison with Dostoevsky while remaining rooted in Bosnia’s specific history.',
  signatureTerm: { term: 'Moral interiority', summary: 'A narrative focus on the changing inner argument through which a person justifies actions under pressure.', text: 'Selimović’s protagonists do not simply choose between right and wrong; they watch their own motives change as they move closer to the power they oppose.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 6 author profiles.`);
