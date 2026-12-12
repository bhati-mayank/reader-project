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
  'To the Lighthouse (Virginia Woolf)': {
    description: 'At a family’s summer house on the Isle of Skye, a promised trip to a nearby lighthouse becomes a point around which domestic hopes, friction, and memory gather. Woolf shifts between minds and across years, making changes in family life and the passage of time part of the novel’s form.',
    quote: { text: '“Yes, of course, if it’s fine tomorrow,”', attribution: 'Mrs. Ramsay, opening section; original English', source: source('Project Gutenberg Australia, To the Lighthouse', 'https://gutenberg.net.au/ebooks01/0100101h.html') },
    note: 'Woolf drew on childhood summers at St Ives, including a remembered disappointment over a lighthouse outing; the fictional setting is the Hebrides, not a direct transcription of the family’s Cornwall visits.',
    noteSource: source('Open Textbooks BC, To the Lighthouse teaching edition and contextual note', 'https://opentextbc.ca/englishliterature/wp-content/uploads/sites/27/2014/07/To-the-Lighthouse-Etext-Edited.pdf')
  },
  'Mrs Dalloway (Virginia Woolf)': {
    description: 'On a single June day in postwar London, Clarissa Dalloway prepares to host an evening party while the city’s streets bring her into contact with memory, social expectation, and other lives. Woolf’s shifting point of view links Clarissa’s inward reflections with those of Septimus Smith, a veteran struggling after the war.',
    quote: { text: 'Mrs. Dalloway said she would buy the flowers herself.', attribution: 'Opening sentence; original English', source: source('Project Gutenberg, Mrs. Dalloway', 'https://www.gutenberg.org/files/71865/71865-h/71865-h.htm') },
    note: 'The novel follows Clarissa through one day and uses recurring memories of Bourton to open out the present. Its parallel attention to Septimus makes the effects of war part of the social world surrounding the party.',
    noteSource: source('Project Gutenberg, Mrs. Dalloway', 'https://www.gutenberg.org/files/71865/71865-h/71865-h.htm')
  },
  'The Waves (Virginia Woolf)': {
    description: 'Six friends’ voices carry the novel from childhood toward old age, interrupted by brief passages tracing the sun’s movement across a day. Woolf’s most formally experimental novel lets interior speech, image, and rhythm do much of the work usually assigned to a conventional narrator.',
    quote: { text: 'The sun had not yet risen.', attribution: 'First interlude; original English', source: source('Cambridge University Press, The Waves excerpt', 'https://assets.cambridge.org/97805213/73265/excerpt/9780521373265_excerpt.pdf') },
    note: 'The book alternates the friends’ interior monologues with nine interludes describing light and landscape. Cambridge’s edition presents the novel as a central example of Woolf’s formal experimentation.',
    noteSource: source('Cambridge University Press, The Waves excerpt', 'https://assets.cambridge.org/97805213/73265/excerpt/9780521373265_excerpt.pdf')
  },
  'Women in Love (D. H. Lawrence)': {
    description: 'Sisters Ursula and Gudrun Brangwen encounter the school inspector Rupert Birkin and the industrialist Gerald Crich, whose relationships place the women’s ambitions alongside intense questions of intimacy, power, and independence. Lawrence sets these private negotiations amid a society unsettled by industrial wealth and the approach of war.',
    quote: { text: '“Everything withers in the bud.”', attribution: 'Gudrun Brangwen, Chapter I, “Sisters”; original English', source: source('Project Gutenberg, Women in Love', 'https://www.gutenberg.org/cache/epub/4240/pg4240-images.html') },
    note: 'Lawrence developed the novel from a manuscript that also led to The Rainbow. Publication was delayed by wartime conditions, and its frank treatment of relationships and sexuality later drew censorship and obscenity challenges.',
    noteSource: source('University of Nottingham, D. H. Lawrence censorship exhibition', 'https://www.nottingham.ac.uk/manuscriptsandspecialcollections/documents/exhibitions/editing-dh-lawrence/censorship.pdf')
  },
  'Sons and Lovers (D. H. Lawrence)': {
    description: 'Growing up in a Nottinghamshire mining family, Paul Morel is drawn into a close emotional bond with his mother while trying to form adult relationships of his own. Lawrence grounds the conflict in the physical world of colliery work and working-class family life, drawing on—but reshaping—his own early surroundings.',
    quote: { text: '“The Bottoms” succeeded to “Hell Row”.', attribution: 'Opening sentence, Part One, Chapter I; original English', source: source('Project Gutenberg, Sons and Lovers', 'https://www.gutenberg.org/files/217/217-h/217-h.htm') },
    note: 'The first chapter places the Morels’ home in a rapidly changing mining landscape. Early readers and reviewers objected to the book’s treatment of sexuality and family life; its publication history includes substantial cuts.',
    noteSource: source('University of Nottingham, D. H. Lawrence censorship exhibition', 'https://www.nottingham.ac.uk/manuscriptsandspecialcollections/documents/exhibitions/editing-dh-lawrence/censorship.pdf')
  },
  'Howards End (E. M. Forster)': {
    description: 'The lives of the intellectual Schlegel sisters, the wealthy Wilcox family, and clerk Leonard Bast intersect around questions of class, culture, and who gets to feel at home in England. The country house named in the title becomes a quiet center for a novel concerned with the divide between public power and personal connection.',
    quote: { text: 'One may as well begin with Helen’s letters to her sister.', attribution: 'Opening sentence, Chapter I; original English', source: source('Project Gutenberg, Howards End', 'https://www.gutenberg.org/cache/epub/2946/pg2946-images.html') },
    note: 'The title names the Wilcox family’s country house, whose ownership and meaning bring the novel’s social worlds together. The recurring injunction “Only connect” is a theme of the book, not a reliable standalone summary of its disagreements.',
    noteSource: source('Penguin Classics, Howards End', 'https://www.penguin.co.uk/books/183807/howards-end-by-e-m-forster/9780141199405')
  },
  'A Passage to India (E. M. Forster)': {
    description: 'When Adela Quested and Mrs. Moore visit the fictional city of Chandrapore, their attempt to know India is shaped by the unequal structures of British rule. A disputed visit to the Marabar Caves strains friendships and exposes the distance between individual goodwill and colonial institutions.',
    quote: { text: 'Except for the Marabar Caves—and they are twenty miles off', attribution: 'Opening of Chapter I; original English', source: source('Lehigh University, A Passage to India digital edition, Chapter I', 'https://scalar.lehigh.edu/a-passage-to-india-1924/chapter-i') },
    note: 'Forster’s title echoes the phrase “passage to India” from Walt Whitman’s poem, while the novel questions whether a meaningful connection can be made under colonial rule. Forster’s own visits and friendships in India informed the setting, but the plot remains fiction.',
    noteSource: source('South Asian Britain, E. M. Forster', 'https://southasianbritain.org/people/e-m-forster/')
  },
  'Nineteen Eighty-Four (George Orwell)': {
    description: 'In Airstrip One, Winston Smith works at the Ministry of Truth, revising the record to fit the Party’s changing account of reality. His private attempt to hold on to memory and independent thought unfolds under surveillance and coercion, in a novel that examines how political power reaches into language and belief.',
    quote: { text: '“the object of power is power”', attribution: 'O’Brien speaking to Winston, Part III; original English', source: source('The Orwell Foundation, Nineteen Eighty-Four', 'https://www.orwellfoundation.com/the-orwell-foundation/orwell/books-by-orwell/nineteen-eighty-four/') },
    note: 'Orwell completed the book while seriously ill with tuberculosis; the Orwell Foundation notes that it introduced terms including “Big Brother,” “thought police,” “doublethink,” and “newspeak.” The title is often read in relation to its 1948 composition, though it is not a simple code for a single year.',
    noteSource: source('The Orwell Foundation, Nineteen Eighty-Four', 'https://www.orwellfoundation.com/the-orwell-foundation/orwell/books-by-orwell/nineteen-eighty-four/')
  },
  'Animal Farm (George Orwell)': {
    description: 'After the animals drive Mr Jones from Manor Farm, their effort to build a fairer society is reshaped by the pigs who take control. Orwell’s fable follows the revolution’s changing rules and promises, using a farmyard story to explore propaganda, political betrayal, and the concentration of power.',
    quote: { text: '“All animals are equal, but some animals are more equal than others.”', attribution: 'The revised commandment, Chapter X; original English', source: source('George Orwell, Animal Farm, full text', 'https://orwell.ru/library/novels/Animal_Farm/english/eaf_go') },
    note: 'Orwell subtitled the book “A Fairy Story.” The Orwell Foundation records that publishers rejected it before its 1945 publication and describes it as an allegory on the Soviet regime; the fable’s political point should not be collapsed into a one-to-one key for every character.',
    noteSource: source('The Orwell Foundation, Animal Farm', 'https://www.orwellfoundation.com/the-orwell-foundation/orwell/books-by-orwell/animal-farm/')
  },
  'The Sea, the Sea (Iris Murdoch)': {
    description: 'Retired theatre director Charles Arrowby settles in a remote coastal house and begins writing his memoirs, expecting solitude to give him command over his past. An unexpected reunion unsettles that self-image, while the sea and the people around him resist being made into parts of his private drama.',
    quote: { text: 'The sea which lies before me as I write glows', attribution: 'Charles Arrowby, opening of “Prehistory”; original English', source: source('Lovereading, The Sea, The Sea opening extract', 'https://www.lovereading.co.uk/extract/3617/The-Sea-The-Sea-by-Iris-Murdoch.html') },
    note: 'The novel is divided into “Prehistory,” “History,” and “Postscript: Life Goes On,” and is told through Arrowby’s memoir. Murdoch won the 1978 Booker Prize for it.',
    noteSource: source('The Booker Prizes, The Sea, the Sea', 'https://thebookerprizes.com/the-booker-library/books/the-sea-the-sea')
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
  note.notes = (note.notes || []).filter(n => n.label !== 'Description context and source' && n.label !== 'Quotation status');
  note.notes.unshift({ label: 'Description context and source', text: d.note, source: d.noteSource });
  changed.push(key);
}
if (changed.length !== Object.keys(records).length) throw new Error(`Updated ${changed.length}/${Object.keys(records).length}: ${changed.join('; ')}`);

authors['Virginia Woolf'] = {
  born: 'Born 25 January 1882 in London · died 28 March 1941 in Sussex.',
  lifeNote: 'Adeline Virginia Stephen grew up in a literary London household and became a central modernist novelist, essayist, and critic. She married Leonard Woolf in 1912; together they founded the Hogarth Press in 1917, which gave them direct control over the design and publication of their writing. Her work transformed the novel through shifts in point of view, attention to consciousness, and experiments with time, while her essays addressed women’s access to education and literary work.',
  funFacts: [
    { kind: 'A press of their own', text: 'Virginia and Leonard Woolf began the Hogarth Press in 1917, initially printing books by hand; it later published major modernist writers as well as Virginia’s work.', source: source('Virginia Woolf Society of Great Britain, Short Biography', 'https://virginiawoolfsociety.org.uk/resources/virginia-woolf-a-short-biography/') },
    { kind: 'Bloomsbury and modernism', text: 'Woolf was associated with the Bloomsbury Group, but her writing ranged beyond that social circle; her novels are known for formal experiments with consciousness and time.', source: source('National Trust, Who was Virginia Woolf?', 'https://www.nationaltrust.org.uk/visit/sussex/monks-house/who-was-virginia-woolf') },
    { kind: 'A life with gaps and illness', text: 'Woolf wrote openly about periods of mental illness in diaries and letters. Biographical accounts should distinguish her documented experiences from retrospective diagnoses.', source: source('National Trust, Who was Virginia Woolf?', 'https://www.nationaltrust.org.uk/visit/sussex/monks-house/who-was-virginia-woolf') }
  ],
  influenceNote: 'Woolf helped reshape modern fiction through interior perspective, formal compression, and a close account of ordinary time. Her novels and essays remain central to modernist and feminist literary study.',
  signatureTerm: { term: 'Stream of consciousness', summary: 'Narration that follows the flow of thought and perception.', text: 'Woolf used shifting interior perspectives and free indirect narration to bring readers close to characters’ changing thoughts without treating consciousness as a tidy sequence.' }
};

authors['D. H. Lawrence'] = {
  born: 'Born 11 September 1885 in Eastwood, Nottinghamshire · died 2 March 1930 in Vence, France.',
  lifeNote: 'David Herbert Lawrence grew up in a Nottinghamshire mining family: his father worked as a coal miner and his mother had been a teacher. After qualifying as a teacher, he left school work to write. His life with Frieda Weekley took him abroad for long periods, and his novels and essays drew both acclaim and legal challenges for their treatment of sexuality, class, industrial work, and human connection.',
  funFacts: [
    { kind: 'Mining country', text: 'Lawrence grew up in Eastwood, where coal mining shaped the daily life and class relations he later wrote about in Sons and Lovers.', source: source('Penguin, D. H. Lawrence author page', 'https://www.penguin.com.au/authors/d-h-lawrence') },
    { kind: 'Teacher before novelist', text: 'Lawrence trained at University College Nottingham and taught in Croydon before illness and the publication of his early writing redirected his career.', source: source('University of Nottingham, D. H. Lawrence biography', 'https://nottsheritagegateway.org.uk/people/dhl.htm') },
    { kind: 'Censorship and publication', text: 'Several of Lawrence’s books faced censorship or delayed publication. The legal history reflects the period’s restrictions and should not be reduced to the claim that every book was banned everywhere.', source: source('University of Nottingham, D. H. Lawrence censorship exhibition', 'https://www.nottingham.ac.uk/manuscriptsandspecialcollections/documents/exhibitions/editing-dh-lawrence/censorship.pdf') }
  ],
  influenceNote: 'Lawrence’s fiction made bodily experience, family power, class, and industrial modernity central literary subjects. His distinctive prose and controversial writing influenced later modernist and postwar fiction.',
  signatureTerm: { term: 'Modernist fiction', summary: 'A literary movement that experiments with form and perception.', text: 'Lawrence combined close psychological attention with forceful descriptions of bodies, landscape, labor, and social constraint.' }
};

authors['E. M. Forster'] = {
  born: 'Born 1 January 1879 in London · died 7 June 1970 in Coventry.',
  lifeNote: 'Edward Morgan Forster studied at King’s College, Cambridge, and became a novelist, essayist, and broadcaster. Travel in Italy and India informed his fiction, especially its attention to class, empire, and the limits of personal understanding. His novels appeared mainly in the first half of the twentieth century; after A Passage to India (1924), he published no further novel during his lifetime, though he continued to write and speak publicly.',
  funFacts: [
    { kind: 'Cambridge and the Apostles', text: 'Forster studied at King’s College, Cambridge, where he joined the discussion society known as the Apostles; several later members were associated with Bloomsbury.', source: source('Harry Ransom Center, E. M. Forster papers finding aid', 'https://research.hrc.utexas.edu/fasearch/findingaid.cfm?eadid=00039') },
    { kind: 'India and friendship', text: 'Forster’s friendship with the Indian scholar Syed Ross Masood and his visits to India informed his writing about colonial relations, though his fictional characters and events are not documentary portraits.', source: source('South Asian Britain, E. M. Forster', 'https://southasianbritain.org/people/e-m-forster/') },
    { kind: 'A novel after a long silence', text: 'A Passage to India was Forster’s last novel published in his lifetime. He remained active as an essayist and broadcaster, and Maurice appeared posthumously in 1971.', source: source('University of Victoria Archives, E. M. Forster Collection', 'https://search.archives.uvic.ca/downloads/e-m-forster-collection.pdf') }
  ],
  influenceNote: 'Forster’s novels are valued for their humane scrutiny of class, empire, intimacy, and the tension between private feeling and public structures. His essays also helped shape later discussion of what novels can do.',
  signatureTerm: { term: 'Only connect', summary: 'Forster’s recurring appeal to bridge divisions between people.', text: 'The phrase appears in Howards End and frames a hope for connection that the novel tests against class and social power.' }
};

authors['George Orwell'] = {
  born: 'Born 25 June 1903 in Motihari, India · died 21 January 1950 in London.',
  lifeNote: 'Eric Arthur Blair, who wrote as George Orwell, was educated in England and served in the Indian Imperial Police in Burma before becoming a journalist and author. His experience of poverty and his service with a left-wing militia in the Spanish Civil War informed a career committed to political reporting and plain, exact prose. His best-known fiction, Animal Farm and Nineteen Eighty-Four, grew from his opposition to authoritarianism and political manipulation.',
  funFacts: [
    { kind: 'A chosen name', text: 'Blair adopted the pen name George Orwell for his first book, Down and Out in Paris and London, published in 1933.', source: source('The Orwell Foundation, About George Orwell', 'https://www.orwellfoundation.com/the-orwell-foundation/about/about-george-orwell/') },
    { kind: 'Spain and the neck wound', text: 'While fighting in Spain with the POUM militia, Orwell was shot through the neck. He later described the experience in Homage to Catalonia; accounts should avoid simplifying the complex political divisions of the war.', source: source('The Orwell Foundation, About George Orwell', 'https://www.orwellfoundation.com/the-orwell-foundation/about/about-george-orwell/') },
    { kind: 'Reporting and political prose', text: 'Orwell’s journalism included first-hand accounts of poverty, colonialism, and political conflict. His essays explain his aim to make political writing an art, rather than treating the phrase as an endorsement of any single party.', source: source('The Orwell Foundation, About George Orwell', 'https://www.orwellfoundation.com/the-orwell-foundation/about/about-george-orwell/') }
  ],
  influenceNote: 'Orwell’s reporting and fiction remain influential for their analysis of propaganda, surveillance, poverty, and political language. His name also gave English the adjective “Orwellian,” which is often used too loosely and benefits from precise context.',
  signatureTerm: { term: 'Orwellian', summary: 'A term for coercive political control and distortion of truth.', text: 'The word comes from Orwell’s writing, especially Nineteen Eighty-Four; it is most useful when tied to the novel’s specific mechanisms of surveillance, language control, and falsified history.' }
};

authors['Iris Murdoch'] = {
  born: 'Born 15 July 1919 in Dublin · died 8 February 1999 in Oxford.',
  lifeNote: 'Dame Iris Murdoch was an Irish-born novelist and philosopher. She studied Classics at Somerville College, Oxford, then philosophy at Cambridge, and taught philosophy at Oxford for many years. Across twenty-six novels and philosophical works, she explored moral attention, freedom, love, and self-deception. Her literary reputation rests in part on bringing philosophical questions into intricate, comic, and psychologically alert fiction.',
  funFacts: [
    { kind: 'Philosophy and fiction', text: 'Murdoch published her first novel, Under the Net, in 1954, after establishing herself as a philosopher; she continued to publish philosophical essays alongside novels.', source: source('Somerville College, Oxford, Iris Murdoch', 'https://www.some.ox.ac.uk/eminent/iris-murdoch/') },
    { kind: 'A wide-ranging novelist', text: 'Murdoch wrote twenty-six novels, often mixing comedy, mythic patterns, and moral or philosophical questions rather than working within a single genre.', source: source('Somerville College, Oxford, Iris Murdoch', 'https://www.some.ox.ac.uk/eminent/iris-murdoch/') },
    { kind: 'Booker recognition', text: 'The Sea, the Sea won the 1978 Booker Prize. Its first-person narrator’s confidence is part of the novel’s subject, so his account should not be treated as an objective record.', source: source('The Booker Prizes, The Sea, the Sea', 'https://thebookerprizes.com/the-booker-library/books/the-sea-the-sea') }
  ],
  influenceNote: 'Murdoch’s novels and moral philosophy connect attention to other people with questions about goodness, freedom, and self-deception. Her work continues to bring philosophical ethics into literary criticism and contemporary moral debate.',
  signatureTerm: { term: 'Moral attention', summary: 'The effort to see other people justly rather than through self-serving fantasy.', text: 'Murdoch treated patient, truthful attention as a moral practice; many of her novels dramatize how imagination can either correct or distort that attention.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Batch 15: updated ${changed.length} books and 5 author profiles.`);
