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
  'Fatelessness (Imre Kertész)': {
    description: 'A fifteen-year-old Hungarian Jewish boy is deported from Budapest and tries to understand the strange sequence of rules, routines, and choices that shapes his experience in Nazi camps. Kertész’s restrained first-person voice resists turning atrocity into an abstract lesson: it follows one young person’s shifting perceptions as he encounters a world designed to deny individuality. The novel’s Hungarian title, *Sorstalanság*, is often rendered as “fatelessness,” but its English publication history includes both *Fateless* and *Fatelessness*.',
    context: 'First published in Hungarian in 1975, *Sorstalanság* is a fictional novel shaped by Kertész’s own deportation as a teenager to Auschwitz and Buchenwald. The English title varies by edition: Tim Wilkinson’s 2004 translation was published as *Fatelessness*, while an earlier English edition appeared as *Fateless*.',
    src: source('Buchenwald Memorial, Imre Kertész; DAAD, Imre Kertész', 'https://www.buchenwald.de/en/geschichte/biografien/ltg-ausstellung/imre-kertesz'),
    fact: 'Kertész spent roughly thirteen years writing and repeatedly reworking *Fatelessness*; it was first published in Hungary in 1975 and later became the first volume of a sequence often called his “trilogy of fate.”',
    factSrc: source('Digital Literature Academy, Imre Kertész biography; Nobel Prize biography', 'https://dia.hu/dia-szerzok/kertesz-imre/biography_en'),
    pending: 'Quotation pending: English editions use different titles and translations; verify the exact edition and wording before quoting.'
  },
  'Embers (Sándor Márai)': {
    description: 'Decades after their friendship broke apart, an aging Hungarian general receives a former friend at his remote estate for a long, carefully prepared conversation. Their reunion becomes an inquiry into memory, loyalty, marriage, and the stories people tell themselves to survive betrayal. The English title comes from the novel’s Hungarian title, *A gyertyák csonkig égnek* (“Candles Burn to the End”), whose image of candles reaching their final embers suits the book’s compressed, nocturnal frame.',
    context: 'Márai published the Hungarian novel *A gyertyák csonkig égnek* in 1942. It became widely known in English as *Embers* after its rediscovery decades later; the English edition’s title and translation history differ from the original Hungarian publication.',
    src: source('The Poetry Foundation, Sándor Márai; Penguin, Embers', 'https://www.poetryfoundation.org/poets/sandor-marai'),
    fact: 'The novel first appeared in 1942, before Márai left Hungary in 1948; it was rediscovered internationally after his death and became a major part of his late twentieth-century readership.',
    factSrc: source('The Poetry Foundation, Sándor Márai', 'https://www.poetryfoundation.org/poets/sandor-marai'),
    pending: 'Quotation pending: the catalog does not specify the English edition; the novel’s translation and title history should be checked against a particular copy.'
  },
  'Satantango (László Krasznahorkai)': {
    description: 'On a failing collective farm, the remaining residents drift between plans to leave and hopes that someone might restore their lives. The arrival of Irimiás, a charismatic figure they had believed dead, stirs those hopes while deepening the novel’s uncertainty about whether change is coming or merely being promised. The title’s tango refers to the book’s circular structure: its chapters move forward and then retrace their path, making repetition part of the community’s trap.',
    context: 'Krasznahorkai’s debut novel, *Sátántangó*, was published in 1985. It follows residents of a deteriorating rural collective farm and is structured in two halves that move in opposite directions, evoking the steps of a tango. The book was adapted into a film by Béla Tarr in collaboration with the author.',
    src: source('Nobel Prize, 2025 Literature Prize biobibliography; Digital Literature Academy, László Krasznahorkai biography', 'https://www.nobelprize.org/uploads/2025/10/biobibliography-literatureprize2025-1.pdf'),
    fact: 'The novel’s reverse-running chapter sequence gives it a tango-like pattern; Béla Tarr and Krasznahorkai later made a long film adaptation together.',
    factSrc: source('Nobel Prize, 2025 Literature Prize biobibliography', 'https://www.nobelprize.org/uploads/2025/10/biobibliography-literatureprize2025-1.pdf'),
    pending: 'Quotation pending: identify the English translation (George Szirtes) and edition before selecting a line; the novel also opens with a Kafka epigraph whose wording varies by translation.'
  },
  'The Melancholy of Resistance (László Krasznahorkai)': {
    description: 'A traveling circus arrives in a small Hungarian town with a vast stuffed whale as its chief attraction, and the spectacle draws a restless crowd into a period of mounting disorder. As the town’s routines fracture, Krasznahorkai follows different observers through rumor, fear, and the struggle to impose order. The whale works as a vivid but deliberately unsettled center: characters project meaning onto it, while the novel leaves the relation between spectacle and political power open to interpretation.',
    context: 'First published in Hungarian in 1989 as *Az ellenállás melankóliája*, the novel is set in a provincial town disrupted by the arrival of a circus and its enormous whale. It was adapted by Béla Tarr as *Werckmeister Harmonies*; that film is a related interpretation, not a substitute for the novel’s structure and narration.',
    src: source('Digital Literature Academy, László Krasznahorkai biography; PEN America, László Krasznahorkai', 'https://dia.hu/dia-szerzok/krasznahorkai-laszlo/biography_en'),
    fact: 'Béla Tarr’s *Werckmeister Harmonies* is based on the novel; the adaptation became one of the major works in the long artistic collaboration between director and writer.',
    factSrc: source('Digital Literature Academy, László Krasznahorkai biography', 'https://dia.hu/dia-szerzok/krasznahorkai-laszlo/biography_en'),
    pending: 'Quotation pending: the English translation is by George Szirtes, but the catalog does not identify an edition or page; no line is supplied from memory.'
  },
  'The Door (Magda Szabó)': {
    description: 'A Hungarian writer hires Emerence, a fiercely capable housekeeper whose authority over the household gradually becomes a form of intimacy neither woman can easily name. Told retrospectively by the writer, the novel examines care, dependence, pride, and the uneasy boundary between respect for another person’s privacy and the wish to protect them. Its title makes a physical threshold carry the weight of Emerence’s guarded life and the narrator’s need to understand it.',
    context: 'Published in Hungary in 1987 as *Az ajtó*, *The Door* is narrated by a writer named Magda and centers on her complicated relationship with Emerence. The New York Review Books edition is translated from Hungarian by Len Rix; this is a literary novel with autobiographical resonances, not a straightforward memoir.',
    src: source('New York Review Books, The Door', 'https://www.nyrb.com/products/the-door'),
    fact: 'The novel’s English-language reception shifted with Len Rix’s translation: the NYRB edition was selected among the New York Times Book Review’s ten best books of 2015, decades after the Hungarian original appeared.',
    factSrc: source('New York Review Books, The Door', 'https://www.nyrb.com/products/the-door'),
    pending: 'Quotation pending: the catalog does not identify a translation or edition; Len Rix’s NYRB edition is one verifiable option, but wording and page location need checking.'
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
authors['Imre Kertész'] = {
  born: 'Born 9 November 1929 in Budapest, Hungary · died 31 March 2016 in Budapest.',
  lifeNote: 'Imre Kertész was a Hungarian Jewish writer who was deported to Auschwitz in 1944 at age fourteen and later transferred to Buchenwald. After returning to Budapest, he worked as a journalist, translator, and writer under Hungary’s communist government. His first novel, *Fatelessness*, drew on the experience of deportation while resisting a conventional autobiographical or redemptive account; Kertész spent more than a decade writing it. Later works, including *Fiasco* and *Kaddish for an Unborn Child*, revisit the consequences of survival and the relation between individual experience and historical language. In 2002 he received the Nobel Prize in Literature for writing that upholds the individual’s fragile experience against historical arbitrariness.',
  funFacts: [
    { kind: 'A first novel written over many years', text: 'Kertész worked on *Fatelessness* for about thirteen years, repeatedly restarting the manuscript before its Hungarian publication in 1975.', source: source('Digital Literature Academy, Imre Kertész biography', 'https://dia.hu/dia-szerzok/kertesz-imre/biography_en') },
    { kind: 'A translator as well as novelist', text: 'Kertész translated major German-language writers into Hungarian, including Nietzsche, Freud, Hofmannsthal, and Wittgenstein.', source: source('Nobel Prize, Imre Kertész biobibliography', 'https://www.nobelprize.org/prizes/literature/2002/kertesz/biographical/') },
    { kind: 'The Nobel recognition', text: 'The 2002 Nobel Prize recognized the way his writing places the vulnerable individual experience against the arbitrary force of history.', source: source('Nobel Prize, Imre Kertész', 'https://www.nobelprize.org/prizes/literature/2002/kertesz/facts/') }
  ],
  factSources: [source('Nobel Prize, Imre Kertész', 'https://www.nobelprize.org/prizes/literature/2002/kertesz/facts/'), source('Buchenwald Memorial, Imre Kertész', 'https://www.buchenwald.de/en/geschichte/biografien/ltg-ausstellung/imre-kertesz')],
  influenceNote: 'Kertész’s fiction is central to postwar European literature and Holocaust writing. Its formal restraint and insistence on the singular, evolving consciousness of a young narrator challenge readers to notice how familiar language can normalize extreme violence; he remains influential in debates about memory, ethics, and representation.',
  signatureTerm: { term: 'Individual experience of history', summary: 'History seen through a person’s limited, changing consciousness rather than as a finished lesson.', text: 'Kertész’s fiction tests what happens when public historical narratives meet the ordinary perceptions and compromises through which one person lives.' }
};
authors['Sándor Márai'] = {
  born: 'Born 11 April 1900 in Kassa, Austria-Hungary (now Košice, Slovakia) · died 21 February 1989 in San Diego, United States.',
  lifeNote: 'Sándor Márai was a Hungarian novelist, poet, journalist, and memoirist from Kassa, a multilingual city that is now part of Slovakia. After traveling and working in several European cities, he settled in Budapest and became one of Hungary’s most widely read writers between the world wars. Opposed to both fascism and communism, he left Hungary in 1948 as the communist regime consolidated power, living in Italy and the United States before settling in San Diego. His writing continued in exile, often returning to language, memory, bourgeois culture, and the loss of home. Much of his work was suppressed or unavailable in Hungary for decades; international readers rediscovered it late in the twentieth century.',
  funFacts: [
    { kind: 'A life across several literary cities', text: 'Márai lived and wrote in Kassa, Frankfurt, Berlin, Paris, Budapest, Italy, and the United States; his movement across borders shaped his writing about language and belonging.', source: source('The Poetry Foundation, Sándor Márai', 'https://www.poetryfoundation.org/poets/sandor-marai') },
    { kind: 'Exile after 1948', text: 'Márai left Hungary as the communist regime took power and continued to write abroad, including for Radio Free Europe before moving to San Diego.', source: source('The Poetry Foundation, Sándor Márai', 'https://www.poetryfoundation.org/poets/sandor-marai') },
    { kind: 'Rediscovered after his death', text: 'Although he was once highly popular in Hungary, translations and reissues brought his novels, memoirs, plays, and poems to a much wider international readership decades later.', source: source('The Poetry Foundation, Sándor Márai', 'https://www.poetryfoundation.org/poets/sandor-marai') }
  ],
  factSources: [source('The Poetry Foundation, Sándor Márai', 'https://www.poetryfoundation.org/poets/sandor-marai'), source('Petőfi Literary Museum, Márai Sándor biography', 'https://www.fs.pim.hu/p/marai-sandor/biografia')],
  influenceNote: 'Márai is an important twentieth-century Hungarian prose writer whose novels and diaries preserve the tensions of Central European urban and bourgeois life through war, authoritarianism, and exile. His late international rediscovery has made questions of displacement, memory, and cultural loss central to his global reception.',
  signatureTerm: { term: 'Exilic memory', summary: 'Writing that records a culture and home from the distance created by forced departure.', text: 'Márai’s narrators often revisit the past as both intimate memory and a vanished social world, with language itself becoming part of what exile threatens.' }
};
authors['László Krasznahorkai'] = {
  born: 'Born 5 January 1954 in Gyula, Hungary.',
  lifeNote: 'László Krasznahorkai is a Hungarian novelist and screenwriter whose fiction turns isolated places, stalled expectations, and fragile systems of authority into expansive moral and metaphysical dramas. Born in Gyula, he studied law before shifting to Hungarian language and literature. His debut novel, *Satantango* (1985), established the patient, recursive style that has become a hallmark of his work. He collaborated for decades with filmmaker Béla Tarr, including on *Satantango* and the film *Werckmeister Harmonies*, based on *The Melancholy of Resistance*. His writing has received major international recognition, including the 2015 International Booker Prize and the 2025 Nobel Prize in Literature, awarded for a body of work that affirms art amid apocalyptic terror.',
  funFacts: [
    { kind: 'The debut novel shaped by a circular dance', text: '*Satantango* appeared in 1985 and established his reputation; its paired forward and reverse sequences echo a tango’s steps.', source: source('Nobel Prize, 2025 Literature Prize biobibliography', 'https://www.nobelprize.org/uploads/2025/10/biobibliography-literatureprize2025-1.pdf') },
    { kind: 'A sustained collaboration with Béla Tarr', text: 'Krasznahorkai co-wrote screenplays with Tarr for adaptations including *Satantango* and *Werckmeister Harmonies*, based on *The Melancholy of Resistance*.', source: source('Digital Literature Academy, László Krasznahorkai biography', 'https://dia.hu/dia-szerzok/krasznahorkai-laszlo/biography_en') },
    { kind: 'The 2025 Nobel Prize', text: 'The Swedish Academy awarded Krasznahorkai the 2025 Nobel Prize in Literature, recognizing the power of art in a time of apocalyptic terror.', source: source('Nobel Prize, László Krasznahorkai', 'https://www.nobelprize.org/prizes/literature/2025/summary/') }
  ],
  factSources: [source('Nobel Prize, 2025 Literature Prize biobibliography', 'https://www.nobelprize.org/uploads/2025/10/biobibliography-literatureprize2025-1.pdf'), source('Digital Literature Academy, László Krasznahorkai biography', 'https://dia.hu/dia-szerzok/krasznahorkai-laszlo/biography_en')],
  influenceNote: 'Krasznahorkai is a major contemporary European novelist whose long, flowing sentences, recursive structures, bleak comedy, and attention to people at the margins have influenced literature and cinema. The 2025 Nobel Prize brought wider attention to a body of work that tests how art and imagination persist amid political and existential collapse.',
  signatureTerm: { term: 'Apocalyptic patience', summary: 'A narrative method that stretches anticipation until waiting itself becomes a force shaping the characters’ world.', text: 'Krasznahorkai’s long sentences and recursive plots make readers experience the duration, rumor, and unstable hope that his characters inhabit.' }
};
authors['Magda Szabó'] = {
  born: 'Born 5 October 1917 in Debrecen, Hungary · died 19 November 2007 in Kerepes, Hungary.',
  lifeNote: 'Magda Szabó was a Hungarian novelist, poet, and translator who studied Hungarian and Latin at the University of Debrecen and began her literary career as a poet. She worked as a teacher and in the Ministry of Religion and Education before political pressure under Hungary’s communist government interrupted her publishing career in the late 1940s and early 1950s. When her work returned to print, she became one of Hungary’s best-known writers, moving between novels, plays, children’s literature, and poetry. *The Door* draws on the emotional complexities of care and dependence, while her larger body of work often revisits women’s lives, family memory, and the pressures of Hungarian history.',
  funFacts: [
    { kind: 'A teacher of Hungarian and Latin', text: 'Before becoming widely known as a novelist, Szabó taught Hungarian and Latin and worked in education.', source: source('Digital Literature Academy, Magda Szabó biography', 'https://dia.hu/dia-szerzok/szabo-magda/eletrajz') },
    { kind: 'Her career was interrupted by politics', text: 'Szabó’s writing was pushed out of public circulation for several years during the communist period; she later returned to publishing and received major national recognition.', source: source('Digital Literature Academy, Magda Szabó biography', 'https://dia.hu/dia-szerzok/szabo-magda/eletrajz') },
    { kind: 'An English-language rediscovery', text: 'Len Rix’s translation helped bring *The Door* to a new English-language readership, with the NYRB Classics edition named among the New York Times Book Review’s ten best books of 2015.', source: source('New York Review Books, The Door', 'https://www.nyrb.com/products/the-door') }
  ],
  factSources: [source('Digital Literature Academy, Magda Szabó biography', 'https://dia.hu/dia-szerzok/szabo-magda/eletrajz'), source('New York Review Books, The Door', 'https://www.nyrb.com/products/the-door')],
  influenceNote: 'Szabó is one of the most important modern Hungarian writers, admired for psychologically complex narratives that connect private relationships with political constraint and national memory. New translations have introduced her work to readers well beyond Hungary, with *The Door* becoming a particularly influential international novel about care, secrecy, and ethical responsibility.',
  signatureTerm: { term: 'Ethics of care', summary: 'A focus on how affection, duty, pride, and privacy complicate the act of looking after another person.', text: 'Szabó’s fiction often treats intimacy as demanding and morally uncertain: care can shelter someone, but it can also become control.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
