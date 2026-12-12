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
  'Selected Poems (Tomas Tranströmer)': {
    description: 'Tranströmer’s poems begin with closely observed places and objects—a harbor, a forest road, a room at night—and open them toward memory, fear, music, and the unknown. His compact images often shift perspective without announcing the change, so ordinary scenes become both sharply physical and quietly uncanny. This catalog entry represents a selection from a career spanning several collections; its exact contents depend on the edition.',
    context: 'Tranströmer’s poems are known for compressed, translucent imagery. His English-language books have appeared in several selections and collected editions, with different translators and contents; the catalog does not identify which volume this title refers to. Robin Fulton and Robert Bly are among the translators represented in English-language editions.',
    src: source('New Directions, Tomas Tranströmer; Poetry Foundation, Tomas Tranströmer', 'https://www.ndbooks.com/author/tomas-transtromer/'),
    pending: 'Quotation pending: the catalog does not identify the selected edition or translator, so the poem and English wording cannot be matched.'
  },
  'Fairy Tales (Hans Christian Andersen)': {
    description: 'Across Andersen’s fairy tales, enchanted objects and transformed lives sit beside hunger, vanity, loneliness, tenderness, and social judgment. Stories such as “The Little Mermaid,” “The Ugly Duckling,” and “The Emperor’s New Clothes” turn wonder into a way of looking closely at human behavior, often leaving readers with an ending more complicated than a simple moral. The title describes a body of stories rather than one fixed book; contents vary among collections.',
    context: 'Andersen first published Fairy Tales Told for Children in 1835, and continued writing tales and stories for decades. His work includes retellings of traditional material as well as original literary fairy tales. The English label Fairy Tales can refer to very different selections and translations; without a named edition, no fixed table of contents or quote can be assigned to this catalog entry.',
    src: source('Royal Danish Library, The Life of Hans Christian Andersen', 'https://www.kb.dk/en/inspiration/hans-christian-andersens-manuscripts-and-letters/life-hans-christian-andersen'),
    pending: 'Quotation pending: the catalog does not identify an anthology, tale, or English translator. Andersen’s stories appear in many different selections and translations.'
  },
  'Either/Or (Søren Kierkegaard)': {
    description: 'Presented as papers gathered and edited by the fictional Victor Eremita, Either/Or gives readers two sharply different voices: an aesthetic writer drawn to sensation and possibility, and Judge William, who argues for a life shaped by commitment and responsibility. Essays, letters, reflections on art and boredom, and the embedded “Seducer’s Diary” make the work part philosophy, part literary experiment. Its title frames a choice, while the book tests how difficult it is to choose a way of living.',
    context: 'Enten–Eller appeared in two volumes in 1843 under the pseudonym Victor Eremita. Part I is attributed to “A,” while Part II presents the papers of Judge William (also translated as Wilhelm); Kierkegaard’s pseudonymous design means the speakers’ views should not simply be treated as the author’s direct statements. English editions also vary in title and translation; the cited Penguin edition is translated by Alastair Hannay.',
    src: source('Penguin Random House, Either/Or; Princeton University Press, Either/Or, Part I', 'https://www.penguinrandomhouse.com/books/328663/eitheror-by-sren-kierkegaard/'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator. The cited Penguin edition is translated by Alastair Hannay.'
  },
  'Lucky Per (Henrik Pontoppidan)': {
    description: 'Per Sidenius, the son of a stern clergyman, leaves his provincial home for Copenhagen with ambitions to become an engineer and reshape Denmark through an audacious project. His drive for independence brings him into new intellectual and social worlds, while love, family inheritance, and his own expectations complicate the idea that success will make him happy. The title’s Danish word lykke can mean both “luck” and “happiness,” a tension that shadows Per’s pursuit of a self-chosen life.',
    context: 'Lykke-Per was written and published in eight volumes from 1898 to 1904. Pontoppidan drew on his own abandoned engineering studies when shaping Per’s ambitions, but the novel is not simply autobiography. Its title carries the double sense of luck and happiness in Danish. The cited English edition is translated by Naomi Lebowitz.',
    src: source('Penguin Random House, Lucky Per; Henrik Pontoppidan Society, biography and works', 'https://www.penguinrandomhouse.com/books/594987/lucky-per-by-henrik-pontoppidan-translated-by-naomi-lebowitz-introduction-by-garth-risk-hallberg/'),
    pending: 'Quotation pending: the catalog does not identify its English edition. The cited Penguin edition is translated by Naomi Lebowitz.'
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

authors['Tomas Tranströmer'] = {
  born: 'Born 15 April 1931 in Stockholm, Sweden · died 26 March 2015.',
  lifeNote: 'Tomas Tranströmer was a Swedish poet and psychologist whose brief, image-rich poems made him one of the most widely read Scandinavian poets of the postwar period. He studied psychology and poetry at Stockholm University and worked as a psychologist, including with young people and people with disabilities. A stroke in 1990 left him with limited speech and movement, but he continued to write; he received the 2011 Nobel Prize in Literature for poetry whose condensed images open fresh ways of seeing reality.',
  funFacts: [
    { kind: 'A poet with a day job', text: 'Tranströmer trained in psychology and worked as a psychologist alongside his literary career.', source: source('New Directions, Tomas Tranströmer', 'https://www.ndbooks.com/author/tomas-transtromer/') },
    { kind: 'Poetry continued after a stroke', text: 'After a debilitating stroke in 1990, Tranströmer continued publishing poetry, including The Sad Gondola and later The Great Enigma.', source: source('New Directions, Tomas Tranströmer', 'https://www.ndbooks.com/author/tomas-transtromer/') },
    { kind: 'A major translator and friend', text: 'American poet Robert Bly translated and edited some of Tranströmer’s work; their long friendship and correspondence later appeared in Air Mail.', source: source('Poetry Foundation, Tomas Tranströmer', 'https://www.poetryfoundation.org/poets/tomas-transtromer') }
  ],
  influenceNote: 'Tranströmer became a defining Scandinavian poet of the postwar era. His compressed images, shifts between the everyday and the uncanny, and musical sense of form influenced poets and readers across languages; the 2011 Nobel Prize brought wider attention to that work.',
  signatureTerm: { term: 'Compressed image', summary: 'A brief, concentrated image that carries more than one emotional or symbolic meaning.', text: 'Tranströmer’s poems often move from precise observation into dreamlike or historical dimensions without losing the grounded detail of the original scene.' }
};

authors['Hans Christian Andersen'] = {
  born: 'Born 2 April 1805 in Odense, Denmark · died 4 August 1875 in Copenhagen.',
  lifeNote: 'Hans Christian Andersen was a Danish writer whose fairy tales became some of the most widely translated works in world literature. Born to a shoemaker and a washerwoman in Odense, he went to Copenhagen at fourteen hoping to work in the theatre. A Royal Danish Theatre director, Jonas Collin, helped secure his education; after trying acting, singing, and dance, Andersen established himself as a writer of novels, plays, travel books, memoirs, and tales. His fairy tales combine traditional story forms with original characters, conversational language, and emotional complexity, and many survive in his drafts and manuscripts at the Royal Danish Library.',
  funFacts: [
    { kind: 'He first went to Copenhagen for the stage', text: 'At fourteen, Andersen left Odense for Copenhagen hoping to become an actor, singer, or dancer at the Royal Danish Theatre; his theatre ambitions did not succeed, but a theatre director became an important patron.', source: source('Royal Danish Library, The Life of Hans Christian Andersen', 'https://www.kb.dk/en/inspiration/hans-christian-andersens-manuscripts-and-letters/life-hans-christian-andersen') },
    { kind: 'A first fairy-tale booklet in 1835', text: 'Andersen published the first booklet of Fairy Tales Told for Children in 1835, the same year as his first novel, The Improvisatore.', source: source('Royal Danish Library, The Life of Hans Christian Andersen', 'https://www.kb.dk/en/inspiration/hans-christian-andersens-manuscripts-and-letters/life-hans-christian-andersen') },
    { kind: 'Drafts show the craft', text: 'The Royal Danish Library preserves drafts and fair copies that document how Andersen revised many of his tales from first idea to finished story.', source: source('Royal Danish Library, From Hans Christian Andersen’s Own Hand', 'https://www.kb.dk/en/inspiration/hans-christian-andersens-manuscripts-and-letters/hans-christian-andersens-own-hand') }
  ],
  influenceNote: 'Andersen gave the literary fairy tale a distinctive modern voice, writing stories for children and adults that combine humor, pathos, social observation, and formal invention. Their continuing translation and adaptation have made his characters and story worlds part of a shared international culture.',
  signatureTerm: { term: 'Literary fairy tale', summary: 'A crafted tale that draws on the patterns of folk narrative while giving the story a distinct authorial voice.', text: 'Andersen both reworked traditional material and created new tales, often using an apparently simple narrator to shift between humor, sympathy, and sharp social observation.' }
};

authors['Søren Kierkegaard'] = {
  born: 'Born 5 May 1813 in Copenhagen, Denmark · died 11 November 1855 in Copenhagen.',
  lifeNote: 'Søren Kierkegaard was a Danish philosopher, theologian, and writer whose experiments with voice and form changed the way philosophy could address a reader’s lived choices. Educated in theology and philosophy at the University of Copenhagen, he completed a dissertation on Socratic irony and began publishing a remarkable series of works in 1843. His engagement to Regine Olsen ended in 1841; the reasons have been much studied, but they cannot be reduced to a single settled explanation. Kierkegaard used pseudonyms, irony, sermons, journals, and direct religious writing to explore faith, responsibility, anxiety, and how a person becomes an individual.',
  funFacts: [
    { kind: 'Many voices, not one authorial lecture', text: 'Kierkegaard published Either/Or through the fictional editor Victor Eremita and assigned its sections to different imagined writers, a strategy that lets readers compare positions without treating them as simple authorial declarations.', source: source('Princeton University Press, Either/Or, Part I; Stanford Encyclopedia of Philosophy, Søren Kierkegaard', 'https://press.princeton.edu/books/paperback/9780691020419/eitheror-part-i') },
    { kind: 'A broken engagement, carefully qualified', text: 'Kierkegaard became engaged to Regine Olsen in 1840 and broke the engagement in 1841. Scholars have proposed different reasons, and the evidence does not establish one final motive.', source: source('Stanford Encyclopedia of Philosophy, Søren Kierkegaard', 'https://plato.stanford.edu/entries/kierkegaard/') },
    { kind: 'A short period of intense authorship', text: 'Either/Or appeared in 1843, at the start of a remarkably productive period in which Kierkegaard published works under both pseudonyms and his own name.', source: source('Stanford Encyclopedia of Philosophy, Søren Kierkegaard', 'https://plato.stanford.edu/entries/kierkegaard/') }
  ],
  influenceNote: 'Kierkegaard is a foundational thinker in existential philosophy and a major literary stylist. His indirect communication, invented authors, and attention to individual choice influenced philosophy, theology, psychology, and modern fiction.',
  signatureTerm: { term: 'Indirect communication', summary: 'A way of writing that makes readers work through competing voices and possibilities instead of handing them a single conclusion.', text: 'Kierkegaard’s pseudonyms and layered texts invite a reader to examine how a position is lived before deciding whether to accept it.' }
};

authors['Henrik Pontoppidan'] = {
  born: 'Born 24 July 1857 in Fredericia, Denmark · died 21 August 1943 near Copenhagen.',
  lifeNote: 'Henrik Pontoppidan was a Danish novelist and short-story writer whose socially observant realism traced the country’s transition from rural life to modern society. The son of a clergyman, he broke with family expectations and studied engineering at Copenhagen’s Polytechnic Institute, but left before completing the course. He worked as a teacher and journalist before becoming a full-time writer. His large novels, including The Promised Land, Lucky Per, and The Kingdom of the Dead, examine religion, class, ambition, and political change. He shared the 1917 Nobel Prize in Literature with Karl Gjellerup.',
  funFacts: [
    { kind: 'Engineering studies fed the fiction', text: 'Pontoppidan left engineering studies before qualifying, and the technical ambition of that period helped shape Lucky Per’s engineer protagonist and grand project.', source: source('Technical University of Denmark, Henrik Pontoppidan', 'https://historie.dtu.dk/DTUs-historie/Nobelpristagere/HenrikPontoppidan-old') },
    { kind: 'A novel published over six years', text: 'Lucky Per appeared as an eight-volume work from 1898 to 1904, rather than as a single-volume novel at its first publication.', source: source('Henrik Pontoppidan Society, Authors Today and Yesterday', 'https://www.henrikpontoppidan.dk/text/seclit/biografier/living_authors.html') },
    { kind: 'A shared Nobel Prize', text: 'Pontoppidan shared the 1917 Nobel Prize in Literature with Danish writer Karl Gjellerup; the award cited Pontoppidan’s descriptions of contemporary Danish life.', source: source('Penguin Random House, Lucky Per', 'https://www.penguinrandomhouse.com/books/594987/lucky-per-by-henrik-pontoppidan-translated-by-naomi-lebowitz-introduction-by-garth-risk-hallberg/') }
  ],
  influenceNote: 'Pontoppidan is a central realist novelist of the Danish Modern Breakthrough. His large-scale fiction records the social and intellectual strains of modernization while resisting easy answers about faith, progress, class, and personal freedom.',
  signatureTerm: { term: 'Danish social realism', summary: 'Fiction that examines people’s lives within the political, religious, and economic structures of modern Denmark.', text: 'Pontoppidan’s novels connect private ambition and moral conflict to broad changes in Danish society, giving his characters room to be both products and critics of their time.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
