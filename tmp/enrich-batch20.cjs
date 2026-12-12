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
  'The Tower (W. B. Yeats)': {
    description: 'In this collection, Yeats writes from the medieval tower house he bought in County Galway, where age, desire, Irish history, and the life of the imagination meet. The poems move between intimate memory and public legend, in a late style that is at once argumentative, musical, and unsparing.',
    quote: { text: 'What shall I do with this absurdity', attribution: 'Opening of “The Tower”; original English', source: source('Yeats.ie, “The Tower”', 'https://yeats.ie/poems/the-tower/') },
    note: 'The title refers to Thoor Ballylee, the medieval tower house Yeats bought in 1917 and used as a summer home. Yeats wrote that the poem was written there; the tower becomes a setting and emblem through which the collection considers time, inheritance, and the poet’s place in Irish history.',
    noteSource: source('Yeats.ie, “The Tower” and Yeats’s note', 'https://yeats.ie/poems/the-tower/')
  },
  'Selected Poems (W. B. Yeats)': {
    description: 'This selection follows Yeats’s changing poetic voice, from early poems shaped by Irish myth and dreamlike imagery to later work marked by political argument, history, aging, and formal compression. Contents and textual choices vary by editor, so the particular selection depends on the edition.',
    quote: null,
    note: '“Selected Poems” names many different editorial collections rather than one fixed book. Contents, ordering, and textual notes vary between editions; a quotation should be tied to the edition represented by this catalog entry before being added.',
    noteSource: source('Yeats.ie, poems and bibliography', 'https://yeats.ie/poems/')
  },
  'Waiting for Godot (Samuel Beckett)': {
    description: 'On a bare country road, Vladimir and Estragon pass the time together while waiting for someone called Godot. Their jokes, quarrels, routines, and brief encounters make the play’s small actions carry questions about time, companionship, uncertainty, and what it means to keep waiting.',
    quote: { text: 'Nothing to be done.', attribution: 'Estragon, opening exchange; English version rewritten by Beckett from the French En attendant Godot', source: source('Cambridge University Press, The New Samuel Beckett Studies (excerpt)', 'https://assets.cambridge.org/97811084/71855/excerpt/9781108471855_excerpt.pdf') },
    note: 'Beckett first wrote the play in French as En attendant Godot, then produced an English version that he described more accurately as a rewrite; the two texts differ in places. This quotation is from the English-language text and is not a translator’s rendering.',
    noteSource: source('Trinity College Dublin, Samuel Beckett', 'https://www.tcd.ie/trinitywriters/draft/writers/samuel-beckett/')
  },
  'Molloy (Samuel Beckett)': {
    description: 'The novel begins with Molloy in a room, trying to explain how he arrived there, then shifts to Moran, a detective sent to find him. Their accounts loosen the boundaries between searcher and sought, memory and invention, as Beckett turns movement, bodily need, and narration into a darkly comic inquiry.',
    quote: { text: 'My mother never refused to see me', attribution: 'Opening of Part I, “Molloy”; English version by Beckett with Patrick Bowles', source: source('London Review Bookshop, extract from Molloy', 'https://www.londonreviewbookshop.co.uk/blog/2025/march/an-extract-from-samuel-beckett-s-molloy') },
    note: 'Molloy was first written and published in French. Beckett made the English version with Patrick Bowles, and the English text should therefore be identified as a collaborative translation/reworking rather than a wholly independent English original.',
    noteSource: source('Trinity College Dublin, Samuel Beckett', 'https://www.tcd.ie/trinitywriters/draft/writers/samuel-beckett/')
  },
  'The Unnamable (Samuel Beckett)': {
    description: 'A voice speaks from an uncertain position, attempting to identify itself while generating and dismantling stories about figures it may or may not be. The novel pares narrative down to language, contradiction, and the pressure to continue speaking, making the reader share its unsettled search for a speaker.',
    quote: null,
    note: 'Beckett first published L’Innommable in French in 1953, then produced the English version himself. Because wording and punctuation can differ by edition, an English quotation should be checked against a named edition before publication.',
    noteSource: source('Trinity College Dublin, Samuel Beckett', 'https://www.tcd.ie/trinitywriters/draft/writers/samuel-beckett/')
  },
  "At Swim-Two-Birds (Flann O'Brien)": {
    description: 'An unnamed Dublin student spends his days in bed and writes a novel in which a writer invents characters who begin to resist their creator. The student’s manuscript, Irish legend, pub talk, and stories nested inside stories collide in a comic experiment about authorship, authority, and the unruly life of fiction.',
    quote: { text: 'Everything has a beginning and an end.', attribution: 'Anthony Lamont, in the student’s embedded manuscript; original English', source: source('Faded Page, At Swim-two-birds', 'https://www.fadedpage.com/books/20200350/html.php') },
    note: 'Brian O’Nolan published this novel as Flann O’Brien in 1939. Its nested manuscripts and rebellious fictional characters make authorship itself part of the story; the title evokes the Irish place-name Snámh dá Én associated with the River Shannon and the legend of Sweeney.',
    noteSource: source('Dictionary of Irish Biography, Brian O’Nolan (“Flann O’Brien”)', 'https://www.dib.ie/biography/onolan-brian-flann-obrien-a6969')
  },
  'The Sea (John Banville)': {
    description: 'After his wife’s death, art historian Max Morden returns to the seaside place where he spent a formative childhood summer. In the rhythms of recollection, the present-day retreat and the remembered holiday begin to overlap, as Banville explores grief, desire, memory, and the stories people tell about their own past.',
    quote: { text: 'They departed, the gods, on the day of the strange tide.', attribution: 'Opening sentence; original English', source: source('The Booker Prizes, extract from The Sea', 'https://thebookerprizes.com/the-booker-library/features/an-extract-from-the-sea-by-john-banville') },
    note: 'The novel won the 2005 Booker Prize. Its returning narrator’s account is shaped by memory and self-interpretation, so the book’s childhood scenes are presented through a consciousness looking back rather than as neutral chronology.',
    noteSource: source('The Booker Prizes, John Banville author page', 'https://thebookerprizes.com/the-booker-library/authors/john-banville')
  },
  'Death of a Naturalist (Seamus Heaney)': {
    description: 'Heaney’s first collection is rooted in rural County Derry: farm work, family memory, local speech, and the close observation of fields and creatures. Its childhood scenes can be sensuous and playful, but they also register how growing knowledge changes a person’s relation to the natural world.',
    quote: { text: 'All year the flax-dam festered in the heart', attribution: 'Opening line of “Death of a Naturalist”; original English', source: source('Poetry Foundation, “Death of a Naturalist”', 'https://www.poetryfoundation.org/poems/57040/death-of-a-naturalist') },
    note: 'The 1966 collection established Heaney’s attention to rural work, landscape, and the texture of spoken language. In later collections, he placed Irish history and the Troubles into wider historical frames; those later concerns should not be collapsed into every poem in this early book.',
    noteSource: source('Poetry Foundation, Seamus Heaney biography', 'https://www.poetryfoundation.org/poets/seamus-heaney')
  },
  'North (Seamus Heaney)': {
    description: 'In this 1975 collection, Heaney turns to the archaeology and legends of northern Europe alongside the Irish landscape and the violence of the Troubles. The poems ask how a poet can inherit history and respond to contemporary conflict without reducing either to a simple political answer.',
    quote: { text: 'I returned to a long strand', attribution: 'Opening of the title poem “North”; original English', source: source('Poetry Foundation, “North”', 'https://www.poetryfoundation.org/poems/48393/north-56d22998bff6c') },
    note: 'The title poem draws on Viking imagery and northern landscapes, while the collection’s historical poems engage the Troubles. Critics have debated the ethics and limits of that analogy; the collection is best described as placing present violence in conversation with longer histories, not as equating them.',
    noteSource: source('Poetry Foundation, Seamus Heaney biography', 'https://www.poetryfoundation.org/poets/seamus-heaney')
  },
  "The Country Girls (Edna O'Brien)": {
    description: 'Caithleen Brady and her spirited friend Baba leave their rural Irish home for convent school and, later, Dublin, where friendship and first love meet the limits placed on young women. O’Brien’s intimate, sharply observant narration captures both the pull of escape and the attachments the girls carry with them.',
    quote: null,
    note: 'O’Brien’s 1960 debut was the first of the Country Girls trilogy. Its direct treatment of young women’s desire and life in conservative Ireland provoked censorship; later accounts sometimes repeat a story that copies were burned, but that detail is disputed and should not be stated as established fact without evidence.',
    noteSource: source('RTÉ Archives, Edna O’Brien', 'https://www.rte.ie/archives/profiles/obrien-edna/')
  }
};

const changed = [];
for (const group of catalog.library || []) for (const book of group.books || []) {
  const key = `${book.title} (${group.author?.name})`, d = records[key];
  if (!d) continue;
  book.description = d.description;
  const note = books[key] || (books[key] = {});
  note.synopsis = d.description;
  if (d.quote) note.quote = d.quote;
  else delete note.quote;
  note.notes = (note.notes || []).filter(n => n.label !== 'Description context and source' && n.label !== 'Quotation status');
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  if (!d.quote) note.notes.unshift({ label: 'Quotation status', text: 'A sourced quotation is still pending. The edition or exact text could not be checked reliably for this catalog entry; keep the quote absent until a specific text can be verified.' });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['W. B. Yeats'] = {
  born: 'Born 13 June 1865 in Dublin · died 28 January 1939 in Menton, France.',
  lifeNote: 'William Butler Yeats grew up between Dublin, London, and County Sligo, whose landscapes and folklore became lasting parts of his imaginative world. With Lady Gregory and others, he helped build the Irish Literary Revival and the theatre that became the Abbey; he also wrote plays, essays, and poetry while serving in the Irish Senate. His work changed from mythic, dreamlike early poems toward a more spare and argumentative style shaped by age, politics, and history. He received the Nobel Prize in Literature in 1923.',
  funFacts: [
    { kind: 'The Abbey Theatre’s founding years', text: 'Yeats helped found the Irish Literary Theatre, which developed into the Abbey Theatre; he remained involved as playwright and board member. The theatre’s public role was bound up with debates about Irish culture and national identity.', source: source('Dictionary of Irish Biography, William Butler Yeats', 'https://www.dib.ie/biography/yeats-william-butler-a9160') },
    { kind: 'A Nobel laureate and senator', text: 'Yeats received the 1923 Nobel Prize in Literature and served as a member of the Irish Senate from 1922 to 1928, bringing a cultural figure into the new state’s public life.', source: source('Oireachtas, Members of the First Seanad biographies', 'https://prelive.oireachtas.ie/en/visit-and-learn/centenaries/seanad100/members-of-the-first-seanad/members-of-the-first-seanad-biographies/') },
    { kind: 'A tower became a working home', text: 'Yeats bought Thoor Ballylee, a medieval tower house in County Galway, in 1917 and used it as a summer home. It became a vivid setting and symbol in his later poetry, including the collection The Tower.', source: source('Yeats.ie, “The Tower”', 'https://yeats.ie/poems/the-tower/') }
  ],
  influenceNote: 'Yeats helped shape modern Irish literature both through his own poetry and through institutions such as the Abbey Theatre. His work made Irish myth and history part of a changing modern poetic language, while later poems confronted political conflict, aging, and artistic responsibility.',
  signatureTerm: { term: 'Irish Literary Revival', summary: 'A cultural movement that renewed Irish writing and theatre through language, folklore, history, and national debate.', text: 'Yeats was a central writer and organizer in the Revival, though its artists did not share one uniform politics or artistic method.' }
};

authors['Samuel Beckett'] = {
  born: 'Born 13 April 1906 in Foxrock, County Dublin · died 22 December 1989 in Paris, France.',
  lifeNote: 'Samuel Beckett studied at Trinity College Dublin and spent much of his adult life in France. He remained in occupied France during the Second World War and joined the Resistance; after his group was exposed, he and Suzanne Deschevaux-Dumesnil escaped to unoccupied territory. From the late 1940s he wrote major works in French and English, often translating or rewriting them between the languages. His spare, formally inventive plays and prose became central to postwar literature and theatre; he received the Nobel Prize in Literature in 1969.',
  funFacts: [
    { kind: 'Resistance work in occupied France', text: 'Beckett joined a French Resistance network in 1940. When the group was betrayed in 1942, he and Suzanne Deschevaux-Dumesnil fled Paris and took refuge in unoccupied France.', source: source('Harry Ransom Center, Samuel Beckett collection', 'https://research.hrc.utexas.edu/fasearch/findingAid.cfm?eadid=00140') },
    { kind: 'A writer across two languages', text: 'Beckett wrote in both French and English and often made his own English versions. He called the English Waiting for Godot a rewrite in recognition of differences from the French play; Molloy’s English version involved Patrick Bowles.', source: source('Trinity College Dublin, Samuel Beckett', 'https://www.tcd.ie/trinitywriters/draft/writers/samuel-beckett/') },
    { kind: 'The Nobel Prize', text: 'The Swedish Academy awarded Beckett the 1969 Nobel Prize in Literature for writing that opened new forms in the novel and drama. He was the third Irish writer to receive the literature prize in that century.', source: source('The Samuel Beckett Society, biography', 'https://samuelbeckettsociety.org/biography/') }
  ],
  influenceNote: 'Beckett pared drama and prose toward silence, repetition, bodily need, and uncertain identity, while retaining a sharp comic sense. His work changed postwar theatre and fiction and continues to challenge the assumption that narrative must explain or resolve what it begins.',
  signatureTerm: { term: 'Theatre of the absurd', summary: 'A postwar critical term for plays that unsettle conventional plot and expose uncertainty in human existence.', text: 'The term is often linked to Waiting for Godot, but it is a later critical label, not a category Beckett used to define his own work.' }
};

authors["Flann O'Brien"] = {
  born: 'Brian O’Nolan was born 5 October 1911 in County Tyrone · died 1 April 1966 in Dublin.',
  lifeNote: 'Brian O’Nolan studied English, Irish, and German at University College Dublin, then worked in the Irish civil service for eighteen years. He wrote At Swim-Two-Birds as Flann O’Brien and a bilingual Irish Times column as Myles na gCopaleen, moving between novel, satire, Irish-language writing, and newspaper performance. The distinct names were creative personae for different kinds of work, not separate authors. His comic inventions and self-conscious narrative structures made him a major precursor for later metafiction.',
  funFacts: [
    { kind: 'Three names, one writer', text: 'O’Nolan published fiction as Flann O’Brien and wrote the Cruiskeen Lawn column as Myles na gCopaleen, alongside writing under his own name in government service.', source: source('Harry Ransom Center, Flann O’Brien papers', 'https://research.hrc.utexas.edu/fasearch/pdf/00102.pdf') },
    { kind: 'A civil servant novelist', text: 'After graduating from University College Dublin, O’Nolan joined the Irish civil service in 1935 and remained there for eighteen years while building a parallel writing career.', source: source('Harry Ransom Center, Flann O’Brien papers', 'https://research.hrc.utexas.edu/fasearch/pdf/00102.pdf') },
    { kind: 'An Irish Times column with a long life', text: 'The Cruiskeen Lawn column appeared from 1940 to 1966, in Irish and English, and became a vehicle for O’Nolan’s parody, wordplay, and social observation.', source: source('Dictionary of Irish Biography, Brian O’Nolan (“Flann O’Brien”)', 'https://www.dib.ie/biography/onolan-brian-flann-obrien-a6969') }
  ],
  influenceNote: 'O’Brien’s novels disrupt the borders between author, narrator, character, and reader, using Irish literary traditions as material for both affection and satire. His experiments helped establish metafiction as a vivid comic form and influenced later writers including Anthony Burgess and contemporary Irish novelists.',
  signatureTerm: { term: 'Metafiction', summary: 'Fiction that draws attention to its own making and the conventions of storytelling.', text: 'At Swim-Two-Birds turns its nested authors and characters into part of the plot, asking who gets to control a story.' }
};

authors['John Banville'] = {
  born: 'Born 8 December 1945 in Wexford, Ireland.',
  lifeNote: 'John Banville grew up in Wexford and began his working life outside university before becoming a writer and newspaper editor. He worked at The Irish Press and The Irish Times, where he was literary editor, while developing a body of formally intricate novels known for precise prose, perception, and memory. The Sea won the 2005 Booker Prize. He has also written crime fiction under the name Benjamin Black, a separate authorial identity for a different genre and voice.',
  funFacts: [
    { kind: 'A career in Irish newspapers', text: 'Banville worked in editorial roles at The Irish Press and The Irish Times, serving as literary editor of the latter from 1988 to 1999.', source: source('Oxford Bibliographies in British and Irish Literature, John Banville', 'https://academic.oup.com/reference/62337/reference-article-abstract/554116985') },
    { kind: 'The Sea and the Booker Prize', text: 'The Sea won the 2005 Booker Prize. Banville later wrote mysteries under the pseudonym Benjamin Black, a parallel career that allowed a different style and genre to develop.', source: source('The Booker Prizes, John Banville', 'https://thebookerprizes.com/the-booker-library/authors/john-banville') },
    { kind: 'A reader of Joyce', text: 'Banville has described reading James Joyce’s Dubliners as a teenager as an early stimulus to writing; the influence appears in his sustained attention to language and perception, though his style developed in a different direction.', source: source('Dublin UNESCO City of Literature, John Banville', 'https://www.dublincityofliterature.ie/literary-city/featured-authors/john-banville') }
  ],
  influenceNote: 'Banville’s fiction is admired for its controlled, musical prose and for making perception itself a source of uncertainty. His novels have extended the possibilities of the historical novel and the first-person psychological narrative in contemporary Irish writing.',
  signatureTerm: { term: 'Unreliable narration', summary: 'A first-person account shaped by a narrator’s limits, omissions, or changing self-understanding.', text: 'In The Sea, Max Morden’s elegant recollections invite attention to how memory edits and arranges experience.' }
};

authors['Seamus Heaney'] = {
  born: 'Born 13 April 1939 in Castledawson, County Derry · died 30 August 2013 in Dublin.',
  lifeNote: 'Seamus Heaney grew up in rural County Derry, studied at Queen’s University Belfast, and began publishing poetry while teaching. His early collections draw on farming, family memory, local speech, and landscape; later books addressed the Troubles and Irish history through myth, archaeology, and ethical questioning. He taught at Harvard for many years and served as Oxford Professor of Poetry from 1989 to 1994. In 1995 he received the Nobel Prize in Literature for work the Academy praised for lyrical beauty and ethical depth.',
  funFacts: [
    { kind: 'A rural beginning', text: 'Heaney was born in County Derry and his early poems frequently return to farm life, tools, speech, and landscapes he knew from childhood.', source: source('Academy of American Poets, Seamus Heaney', 'https://poets.org/poet/seamus-heaney') },
    { kind: 'The Nobel Prize', text: 'Heaney received the 1995 Nobel Prize in Literature. The Academy cited the lyrical beauty and ethical depth of his writing, including its attention to everyday life and the living past.', source: source('Poetry Foundation, Seamus Heaney biography', 'https://www.poetryfoundation.org/poets/seamus-heaney') },
    { kind: 'A poet and a teacher', text: 'Heaney taught at Harvard University for two decades and held the Oxford Professorship of Poetry from 1989 to 1994 while continuing to publish poetry, translation, and criticism.', source: source('Poetry Foundation, Seamus Heaney biography', 'https://www.poetryfoundation.org/poets/seamus-heaney') }
  ],
  influenceNote: 'Heaney joined exact attention to ordinary rural life with a searching engagement with history and political violence. His work made local speech and landscapes carry broad cultural meaning without losing their physical specificity, and his translations renewed older texts for modern readers.',
  signatureTerm: { term: 'Bog poems', summary: 'A group of poems that use preserved bodies found in northern European peat bogs to reflect on ancient ritual and modern violence.', text: 'Heaney’s bog poems connect archaeological discovery with the Troubles, but the analogy remains ethically difficult and has been actively debated.' }
};

authors["Edna O'Brien"] = {
  born: 'Born 15 December 1930 in Tuamgraney, County Clare · died 27 July 2024 in London.',
  lifeNote: 'Edna O’Brien grew up in County Clare, studied pharmacy in Dublin, and moved to London in the 1950s. Her debut, The Country Girls (1960), brought the lives, desire, and voices of young women in rural Ireland into direct view and provoked censorship in a conservative society. Across more than six decades she wrote novels, stories, plays, memoir, and biography, widening her subjects to include political violence and women’s lives beyond Ireland. She became one of the most influential Irish prose writers of her generation.',
  funFacts: [
    { kind: 'A debut that challenged censorship', text: 'The Country Girls was published in 1960 and banned by Irish censors for its treatment of sexuality. Claims that copies were publicly burned are disputed; censorship is established, but the burning story should be identified as an unverified account.', source: source('RTÉ Archives, Edna O’Brien', 'https://www.rte.ie/archives/profiles/obrien-edna/') },
    { kind: 'A wide-ranging body of work', text: 'O’Brien wrote novels, short stories, plays, poetry, memoir, and biography, including a 1999 biography of James Joyce. Her fiction later addressed political and social issues well beyond her early rural settings.', source: source('UCD Special Collections, Edna O’Brien Papers', 'https://www.ucd.ie/t4cms/Guide59.pdf') },
    { kind: 'Women’s lives at the center', text: 'Her fiction repeatedly attends to women’s desire, friendship, dependence, and self-determination, themes that made her debut controversial and later helped secure its place in Irish literary history.', source: source('The Irish Times, Edna O’Brien obituary', 'https://www.irishtimes.com/obituaries/2024/07/28/edna-obrien-obituary-flamboyant-fearless-and-outspoken-irish-writer/') }
  ],
  influenceNote: 'O’Brien widened the subjects and voices represented in Irish fiction, especially through frank accounts of women’s desire and the constraints of family, religion, and social convention. Her work made private lives part of public debate and influenced later generations of Irish women writers.',
  signatureTerm: { term: 'Bildungsroman', summary: 'A novel that traces a young person’s development toward adulthood and a place in society.', text: 'The Country Girls follows two young women as they leave rural home for education and city life, while complicating the idea that growing up is a simple passage to freedom.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 20: updated ${changed.length} books and 5 author profiles.`);
