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
  'The Radetzky March (Joseph Roth)': {
    description: 'Across three generations of the Trotta family, Roth traces the fortunes of an Austrian military household as the Habsburg Empire moves toward its end. The family’s private loyalties and inherited sense of duty make this intimate saga a portrait of a larger world losing its old certainties.',
    note: 'First published in 1932, Radetzkymarsch takes its title from Johann Strauss Sr.’s 1848 march, a celebratory military composition that became associated with Habsburg imperial ceremony. Roth’s novel looks back at the empire through a family story rather than a neutral chronicle; its elegiac loyalty to the old order reflects Roth’s own response to the rise of nationalism and fascism.',
    noteSource: source('Joseph Roth, Posen Library author biography', 'https://www.posenlibrary.com/author/joseph-roth'),
    pending: 'Quotation pending: the catalog does not specify an English translation; English wordings differ.'
  },
  'Malina (Ingeborg Bachmann)': {
    description: 'In Vienna, an unnamed woman writer shares a life and apartment with Malina while remaining emotionally bound to Ivan. The novel moves among intimate dialogue, memory, dream, and interior monologue, testing the limits of language as it explores love, identity, gender, and the persistence of violence beneath ordinary life.',
    note: 'Published in 1971, Malina is Bachmann’s only completed novel and the first completed work of her planned Todesarten (“Ways of Dying”) cycle. Its divided voices and unstable borders between dream and waking life make the novel’s form central to its inquiry into gendered power and postwar memory.',
    noteSource: source('Suhrkamp, Malina, English rights edition', 'https://www.suhrkamp.de/rights/book/ingeborg-bachmann-malina-fr-9783518015346'),
    pending: 'Quotation pending: the catalog does not specify a translation; the English text is translated.'
  },
  'Correction (Thomas Bernhard)': {
    description: 'After an illness, an unnamed narrator returns to Austria and begins sorting the papers left by his friend Roithamer, a brilliant scientist. The papers circle around Roithamer’s exacting architectural project—a cone built for his sister—and the relentless revisions through which he tried to make an idea perfect.',
    note: 'Korrektur was published in German in 1975. The novel’s three-part structure circles around Roithamer’s papers and his plan for the Cone; its title points to both his repeated revisions and the narrator’s effort to arrange and understand the legacy he has inherited.',
    noteSource: source('Thomas Bernhard Archive, Korrektur', 'https://thomasbernhard.at/das-werk/prosa/romane/korrektur/'),
    pending: 'Quotation pending: several English editions exist, but the catalog does not specify a translator or edition.'
  },
  'Extinction (Thomas Bernhard)': {
    description: 'Living in Rome, Franz-Josef Murau writes about his upbringing at the family estate of Wolfsegg and the Austrian social world he has chosen to leave. When events draw him back, his account becomes a searching, often caustic examination of family inheritance, public memory, and the presence of Nazi history in postwar respectability.',
    note: 'Auslöschung was published in 1986 and is Bernhard’s final novel. Its subtitle, Ein Zerfall (“A Disintegration”), signals a book shaped as a long account by Murau rather than a conventional sequence of scenes; the English title Extinction translates the main title but not the subtitle.',
    noteSource: source('Suhrkamp, Extinction', 'https://www.suhrkamp.de/rights/book/thomas-bernhard-extinction-fr-9783518415092'),
    pending: 'Quotation pending: the catalog does not specify an English translator or edition.'
  },
  'The Piano Teacher (Elfriede Jelinek)': {
    description: 'Erika Kohut teaches piano at the Vienna Conservatory and lives under the watchful control of her mother. Her guarded private life shifts when music student Walter Klemmer pursues her, and Jelinek uses their uneasy relationship to probe desire, humiliation, gendered power, and the discipline of artistic training.',
    note: 'Jelinek published Die Klavierspielerin in 1983. Her own musical training informs the novel’s conservatory setting, but the book is a severe work of fiction, not a transparent account of the author’s life. Its English title differs from the literal German title, “The Piano Player.”',
    noteSource: source('Rowohlt, The Piano Teacher', 'https://www.rowohlt.de/verlag/rights/book/elfriede-jelinek-die-klavierspielerin-9783499019111'),
    pending: 'Quotation pending: no English translator or catalog edition is specified.'
  }
};

const changed = [];
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = records[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  note.quote = null;
  note.notes = (note.notes || []).filter(n => !['Description context and source', 'Quotation status'].includes(n.label));
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  note.notes.push({ label: 'Quotation status', text: d.pending });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Joseph Roth'] = {
  born: 'Born 2 September 1894 in Brody, Galicia · died 27 May 1939 in Paris, France.',
  lifeNote: 'Joseph Roth was a German-language journalist and novelist from Brody in the eastern reaches of the Austro-Hungarian Empire. After military service in the First World War, he became a celebrated Viennese and Berlin journalist, writing crisp feuilletons as well as novels about soldiers, migrants, and people displaced by political change. The Radetzky March (1932) turned back toward the Habsburg world whose collapse had shaped his generation. After the Nazi rise to power he lived in exile in Western Europe, writing under increasingly precarious conditions until his death in Paris.',
  funFacts: [
    { kind: 'A star journalist as well as a novelist', text: 'In the 1920s Roth became one of the best-paid and most cosmopolitan journalists in the German-speaking world, publishing travel writing, feuilletons, and essays alongside his novels.', source: source('Posen Library, Joseph Roth', 'https://www.posenlibrary.com/author/joseph-roth') },
    { kind: 'A shift from city life to imperial memory', text: 'Roth began with modern urban stories but turned in the 1930s toward historical depictions of East European life before 1914, including The Radetzky March.', source: source('Posen Library, Joseph Roth', 'https://www.posenlibrary.com/author/joseph-roth') },
    { kind: 'A writer in exile', text: 'After 1933 Roth left Germany and moved among expatriate communities in Western Europe. His later writing remained prolific even as his material circumstances grew increasingly desperate.', source: source('Posen Library, Joseph Roth', 'https://www.posenlibrary.com/author/joseph-roth') }
  ],
  influenceNote: 'Roth’s journalism captured the textures and political fractures of Central Europe, while his novels gave lasting form to the dislocation of people living through the end of empire and the rise of authoritarianism. The Radetzky March remains one of the major literary elegies for the Habsburg world.',
  signatureTerm: { term: 'Feuilleton', summary: 'A short newspaper essay that blends observation, cultural criticism, and literary style.', text: 'Roth’s experience as a feuilletonist sharpened the precise scenes and social observations that give his novels their historical texture.' }
};

authors['Ingeborg Bachmann'] = {
  born: 'Born 25 June 1926 in Klagenfurt, Austria · died 17 October 1973 in Rome, Italy.',
  lifeNote: 'Ingeborg Bachmann was an Austrian poet, novelist, essayist, and radio dramatist whose work examined love, language, war, and the afterlife of fascism. She first became widely known as a poet through readings with Gruppe 47, then broadened her work across genres. Malina (1971), her only completed novel, was conceived as part of the wider Todesarten project. Bachmann’s intense attention to the violence hidden in everyday relations and in public language made her a central postwar European writer.',
  funFacts: [
    { kind: 'A poet’s public debut', text: 'Bachmann first rose to prominence after reading her poems at a meeting of Gruppe 47, an influential postwar literary gathering.', source: source('Suhrkamp, Ingeborg Bachmann', 'https://www.suhrkamp.de/rights/person/ingeborg-bachmann-p-167') },
    { kind: 'A writer across forms', text: 'Alongside poetry, Bachmann published radio plays, essays, short fiction, and her only completed novel, Malina.', source: source('Suhrkamp, Ingeborg Bachmann', 'https://www.suhrkamp.de/rights/person/ingeborg-bachmann-p-167') },
    { kind: 'A larger unfinished cycle', text: 'Malina was the first and only completed novel associated with Bachmann’s planned Todesarten (“Ways of Dying”) project.', source: source('Suhrkamp, Malina', 'https://www.suhrkamp.de/rights/book/ingeborg-bachmann-malina-fr-9783518015346') }
  ],
  influenceNote: 'Bachmann’s writing joined exacting formal invention to urgent questions about the persistence of fascism, misogyny, and violence in postwar life. Her work remains central to debates about language, gender, and the limits of individual freedom.',
  signatureTerm: { term: 'Todesarten', summary: '“Ways of Dying,” Bachmann’s name for a planned cycle of prose exploring forms of social and psychological destruction.', text: 'The unfinished project provides a frame for Malina, whose private relationships carry wider questions about gendered power and historical violence.' }
};

authors['Thomas Bernhard'] = {
  born: 'Born 9 February 1931 in Heerlen, Netherlands · died 12 February 1989 in Gmunden, Austria.',
  lifeNote: 'Thomas Bernhard grew up in Austria and Bavaria, with his maternal grandfather, the writer Johannes Freumbichler, a formative presence in his childhood. He trained in music at Salzburg’s Mozarteum before turning to poetry, prose, and theatre. Novels such as Correction and Extinction are built from spiraling monologues, repetitions, and fiercely comic denunciations of family, cultural institutions, and Austrian self-image. His plays repeatedly provoked controversy, making him one of the most influential and polarizing Austrian writers after 1945.',
  funFacts: [
    { kind: 'A musical education', text: 'Bernhard studied music and drama at the Mozarteum in Salzburg before becoming known for prose and theatre.', source: source('Austrian National Library, Thomas Bernhard', 'https://www.onb.ac.at/sammlungen/literaturarchiv/bestaende/personen/bernhard-thomas-1931-1989') },
    { kind: 'A grandfather who shaped his early life', text: 'The writer Johannes Freumbichler, Bernhard’s maternal grandfather, was a formative figure in his childhood and introduced him to a literary world.', source: source('Thomas Bernhard archive, About Thomas Bernhard', 'https://thomasbernhard.at/das-leben/ueber-thomas-bernhard/') },
    { kind: 'A deliberately restricted posthumous legacy', text: 'Bernhard’s will sought to prohibit publication and performance of his works in Austria after his death; the prohibition was later lifted by the estate’s foundation.', source: source('Literaturlexikon Online, Thomas Bernhard', 'https://literaturlexikon.uni-saarland.de/autoren/thomas-bernhard-1931-1989') }
  ],
  influenceNote: 'Bernhard made repetition, hyperbole, and relentless monologue into tools for exposing complacency and historical evasion. His work transformed the novel and the stage into arenas for fierce cultural criticism, and its formal daring continues to influence writers across languages.',
  signatureTerm: { term: 'Monologic prose', summary: 'Narrative driven by an extended, single voice that revisits and revises its claims.', text: 'Bernhard’s long sentences and recursive narration make obsession visible in the act of speaking.' }
};

authors['Elfriede Jelinek'] = {
  born: 'Born 20 October 1946 in Mürzzuschlag, Styria, Austria.',
  lifeNote: 'Elfriede Jelinek is an Austrian novelist, playwright, poet, and essayist whose work attacks social clichés and the power relations concealed within them. Raised in Vienna, she studied music from childhood and trained in organ, piano, and composition at the Conservatory. Her fiction and theatre use allusion, parody, fractured voices, and wordplay to expose misogyny, class power, nationalism, and Austria’s contested memory of fascism. The Piano Teacher (1983) established her internationally; the Swedish Academy awarded her the 2004 Nobel Prize in Literature for her novels and plays.',
  funFacts: [
    { kind: 'Formal music training', text: 'Jelinek studied organ and piano as a child and later pursued composition and other musical studies at the Vienna Conservatory.', source: source('Austrian Federal Ministry for European and International Affairs, Elfriede Jelinek', 'https://www.bmeia.gv.at/fileadmin/user_upload/Zentrale/Kultur/Publikationen/Calliope_2019.pdf') },
    { kind: 'Music shaped her prose', text: 'Jelinek has written across novels, plays, radio, opera, essays, and film; critics often describe the patterning of her language through musical terms.', source: source('Centre for the Study of Contemporary Women’s Writing, Elfriede Jelinek', 'https://ilcs.sas.ac.uk/research-centres/centre-study-contemporary-womens-writing-ccww/ccww-author-pages/german/elfriede-jelinek') },
    { kind: 'Nobel recognition', text: 'Jelinek received the 2004 Nobel Prize in Literature for writing that uses novels and plays to expose the absurdity and coercive force of social clichés.', source: source('Centre for the Study of Contemporary Women’s Writing, Elfriede Jelinek', 'https://ilcs.sas.ac.uk/research-centres/centre-study-contemporary-womens-writing-ccww/ccww-author-pages/german/elfriede-jelinek') }
  ],
  influenceNote: 'Jelinek’s formally daring work has expanded feminist writing and political theatre by showing how ideology lives in everyday idiom, popular culture, and inherited narrative forms. Her Nobel recognition affirmed a body of work that makes language itself a site of social conflict.',
  signatureTerm: { term: 'Polyphonic language', summary: 'Writing that brings competing voices and social registers into active tension.', text: 'Jelinek’s prose and plays layer quotation, cliché, parody, and allusion so that language reveals the power structures it usually hides.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 26: updated ${changed.length} books and 4 author profiles.`);
