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
  'Miss Julie (August Strindberg)': {
    description: 'On Midsummer’s Eve, Julie, the count’s daughter, joins the servants’ celebration and finds herself in a charged encounter with Jean, her father’s valet. Set largely in the estate kitchen, Strindberg’s one-act play lets class, gender, desire, and authority collide over a single night. The title keeps the focus on Julie while the play tests how much control she has over the role her rank assigns her.',
    context: 'Strindberg wrote Fröken Julie in 1888 and subtitled it “A Naturalistic Tragedy.” The action takes place in a count’s kitchen on Midsummer Eve; Strindberg’s preface made the play an explicit statement of his theatrical ideas, though that preface should be read as the author’s argument rather than a neutral account of the play.',
    src: source('The Fifth Desk, Miss Julie', 'https://www.thefifthdesk.org/work/miss-julie/'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator.'
  },
  'The Red Room (August Strindberg)': {
    description: 'Idealistic civil servant Arvid Falk leaves a secure post to pursue a life in writing and journalism, moving through Stockholm’s artistic, political, publishing, and commercial circles. Each new milieu exposes another bargain between public respectability and private interest. The “red room” of the title is the gathering place where a group of bohemians argue over the city and its institutions; Strindberg turns their talk into a lively social satire.',
    context: 'Röda rummet was published in 1879 and marked Strindberg’s literary breakthrough. Norvik Press describes it as a satire of Stockholm society and a panoramic portrait of a rapidly changing city; the red room itself is the bohemian meeting place at Berns Salonger. The cited Norvik Press edition is translated by Peter Graves.',
    src: source('Norvik Press, The Red Room', 'https://norvikpress.com/product/the-red-room/'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator. The cited Norvik Press edition is translated by Peter Graves.'
  },
  "Gösta Berling's Saga (Selma Lagerlöf)": {
    description: 'A disgraced former minister finds refuge among the Cavaliers of Ekeby, a circle of spirited, wayward men living on the estates of nineteenth-century Värmland. Their loves, rivalries, reversals, and extravagant schemes unfold in a landscape where local memory and folk legend keep shaping the present. The title names the central figure and frames his story as a saga: a sequence of episodic adventures told with the scale and wonder of oral legend.',
    context: 'Gösta Berlings saga was Lagerlöf’s first novel, published in 1891. She drew on stories and legends from her home region of Värmland, and the book’s episodic, fabulist mode helped establish the distinctive narrative style for which she became known. English title and wording vary among translations.',
    src: source('Store norske leksikon, Selma Lagerlöf', 'https://snl.no/Selma_Lagerl%C3%B6f'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator.'
  },
  'The Dwarf (Pär Lagerkvist)': {
    description: 'At a Renaissance Italian court, a dwarf serves a prince and keeps a private diary of the intrigues, feasts, rivalries, and military ambitions around him. His clipped, cold observations make him both a participant in the court’s violence and an unsettling lens on it. The title identifies the narrator by the courtly role that defines his position, while the diary form lets readers confront the gap between his self-image and the world he describes.',
    context: 'Dvärgen was first published in 1944. Lagerkvist sets the diary novel at a Renaissance Italian court and uses the dwarf’s account to examine cruelty and the attraction of violence. The English title The Dwarf is the established translation of Dvärgen.',
    src: source('Bonnierförlagen, Dvärgen study guide; Svenska Akademien, Pär Lagerkvist', 'https://www.bonnierforlagen.se/wp-content/uploads/2020/11/lh-dvargen.pdf'),
    pending: 'Quotation pending: the catalog does not identify an English edition or translator.'
  },
  'Pippi Longstocking (Astrid Lindgren)': {
    description: 'Pippi, a remarkably strong and self-reliant girl, moves into Villa Villekulla with a horse, a monkey, and a suitcase of gold. Her neighbors Tommy and Annika become her companions as she meets the rules of adult life with imaginative mischief and a confidence all her own. The Swedish title Pippi Långstrump means “Pippi Longstocking”; the memorable name came first, and Lindgren later decided its owner had to be just as extraordinary.',
    context: 'Pippi Longstocking (Pippi Långstrump) was first published in 1945. Lindgren’s daughter Karin had coined the name while asking for a story in 1941; Lindgren wrote down the stories during recovery from a sprained ankle, and an early manuscript was rejected before she revised it and entered Rabén & Sjögren’s 1945 children’s-book competition, where it won first prize. Modern English editions use different translations, including Tiina Nunnally and Susan Beard.',
    src: source('Astrid Lindgren, Career', 'https://www.astridlindgren.com/gb/about-astrid-lindgren/career'),
    pending: 'Quotation pending: the catalog does not identify its English edition. The official site lists multiple English translations, including Tiina Nunnally and Susan Beard.'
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

authors['August Strindberg'] = {
  born: 'Born 22 January 1849 in Stockholm · died 14 May 1912 in Stockholm.',
  lifeNote: 'August Strindberg was a Swedish novelist, playwright, poet, journalist, and visual artist whose restless career helped remake Swedish literature and modern theatre. He studied at Uppsala University, worked as a journalist and as an assistant at the Royal Library, and became a public literary figure with the satirical novel The Red Room. His life included periods abroad, a prosecution over the short-story collection Married, and a psychological crisis in Paris that he later described in Inferno. His writing moved from naturalist drama toward the dreamlike and expressionist forms of his later plays.',
  funFacts: [
    { kind: 'A novelist as well as a dramatist', text: 'The Red Room was Strindberg’s first novel and his literary breakthrough; he also wrote journalism, essays, poetry, and books on Swedish and Stockholm history.', source: source('Norvik Press, The Red Room; Albert Bonniers Förlag, August Strindberg', 'https://norvikpress.com/product/the-red-room/') },
    { kind: 'A public trial', text: 'Strindberg was prosecuted for an alleged press offence connected with the first volume of Married (Giftas) in 1884 and was acquitted.', source: source('Albert Bonniers Förlag, August Strindberg', 'https://www.albertbonniersforlag.se/forfattare/5468/august-strindberg/') },
    { kind: 'From naturalism to dream drama', text: 'Miss Julie is a naturalistic tragedy, while later works such as A Dream Play developed a more fluid, dreamlike dramatic form.', source: source('Strindberg Society, Biography', 'https://auguststrindberg.se/biography/') }
  ],
  influenceNote: 'Strindberg is a major figure in world drama and modern Swedish literature. Miss Julie became a landmark of naturalistic theatre, while his later dream plays offered a different route toward modernist and expressionist stage writing. His forceful, sometimes contradictory views remain part of the debate around his work.',
  signatureTerm: { term: 'Naturalistic tragedy', summary: 'Drama that treats behavior as shaped by social conditions, inheritance, and immediate circumstance.', text: 'In Miss Julie, Strindberg compresses class conflict and personal desire into a single setting and an unusually short span of time.' }
};

authors['Selma Lagerlöf'] = {
  born: 'Born 20 November 1858 at Mårbacka in Värmland, Sweden · died 16 March 1940.',
  lifeNote: 'Selma Lagerlöf was a Swedish novelist and storyteller whose fiction joined regional memory, folk legend, and vivid narrative invention. She grew up at Mårbacka, trained as a teacher in Stockholm, and taught at a girls’ school in Landskrona before leaving teaching to write full time. Her debut novel, Gösta Berling’s Saga (1891), drew on stories and legends from Värmland. In 1909 she became the first woman to receive the Nobel Prize in Literature; in 1914 she also became the first woman elected to the Swedish Academy.',
  funFacts: [
    { kind: 'A teaching career before authorship', text: 'Lagerlöf trained at Stockholm’s Higher Teachers’ Seminary and taught in Landskrona from 1885 to 1895 before supporting herself through writing.', source: source('Svenska Akademien, Selma Lagerlöf', 'https://www.svenskaakademien.se/svenska-akademien/ledamotsregister/selma-lagerl%C3%B6f') },
    { kind: 'A regional wellspring', text: 'She built Gösta Berling’s Saga from legends and stories connected to her home region of Värmland, recasting local material in an imaginative, episodic form.', source: source('Store norske leksikon, Selma Lagerlöf', 'https://snl.no/Selma_Lagerl%C3%B6f') },
    { kind: 'Two firsts in Swedish literary life', text: 'Lagerlöf was the first woman awarded the Nobel Prize in Literature, in 1909, and the first woman elected to the Swedish Academy, in 1914.', source: source('Svenska Akademien, Selma Lagerlöf', 'https://www.svenskaakademien.se/svenska-akademien/ledamotsregister/selma-lagerl%C3%B6f') }
  ],
  influenceNote: 'Lagerlöf helped shape modern Swedish narrative through a style that draws on oral storytelling, regional legends, and psychological insight. Her early novels and later works for children and adults made her one of Sweden’s most widely read writers and a major international literary figure.',
  signatureTerm: { term: 'Fabulist storytelling', summary: 'Narrative that folds legend, folklore, and imaginative invention into the world of the novel.', text: 'Lagerlöf could make a region’s remembered stories feel newly alive, combining them with character-driven plots and a modern narrator’s control.' }
};

authors['Pär Lagerkvist'] = {
  born: 'Born 23 May 1891 in Växjö, Sweden · died 11 July 1974.',
  lifeNote: 'Pär Lagerkvist was a Swedish poet, novelist, playwright, and essayist whose spare, symbolic writing confronts cruelty, faith, doubt, and the search for meaning. After studying humanities at Uppsala, he traveled to Paris in 1913, where modernist and expressionist art influenced his early aesthetic ideas. He later spent extended periods in Denmark, France, and Italy before settling near Stockholm. The Swedish Academy elected him in 1940, and he received the 1951 Nobel Prize in Literature for the independent artistic force with which his writing pursued humanity’s enduring questions.',
  funFacts: [
    { kind: 'A manifesto on art', text: 'After encountering expressionist art in Paris, Lagerkvist published Ordkonst och bildkonst (Word Art and Image Art) in 1913, arguing for a new, direct artistic expression.', source: source('Pär Lagerkvist Estate, Biography', 'https://parlagerkvist.com/biography.html') },
    { kind: 'The Dwarf and the wartime moment', text: 'Dvärgen appeared in 1944, during the final phase of the Second World War; its Renaissance court setting gives Lagerkvist a stylized frame for studying evil and violence.', source: source('Bonnierförlagen, Dvärgen study guide', 'https://www.bonnierforlagen.se/wp-content/uploads/2020/11/lh-dvargen.pdf') },
    { kind: 'Nobel laureate and Swedish Academy member', text: 'Lagerkvist joined the Swedish Academy in 1940 and was awarded the Nobel Prize in Literature in 1951.', source: source('Svenska Akademien, Pär Lagerkvist', 'https://www.svenskaakademien.se/svenska-akademien/ledamotsregister/p%C3%A4r-lagerkvist') }
  ],
  influenceNote: 'Lagerkvist brought modernist compression and symbolic fable to large ethical and religious questions. The stark perspective of The Dwarf and the spiritual uncertainty of later fiction made him an influential postwar Swedish writer and an internationally recognized Nobel laureate.',
  signatureTerm: { term: 'Existential fable', summary: 'A pared-back, often historical or symbolic story used to examine moral and spiritual questions.', text: 'Lagerkvist’s settings can feel distant from the present, but his compressed characters and conflicts ask direct questions about evil, faith, and human responsibility.' }
};

authors['Astrid Lindgren'] = {
  born: 'Born 14 November 1907 at Näs farm near Vimmerby, Sweden · died 28 January 2002 in Stockholm.',
  lifeNote: 'Astrid Lindgren was a Swedish author, editor, and public advocate whose books gave children lively, independent characters and imaginative worlds. She grew up on a farm in Småland, moved to Stockholm as a young adult, and worked in office and editorial roles before becoming one of Sweden’s best-known writers. Her daughter Karin supplied the name Pippi Longstocking in 1941; Lindgren began writing down the stories in 1944, and the first Pippi book appeared in 1945. Beyond her writing, Lindgren spoke publicly for children’s rights, equality, animal welfare, and opposition to violence.',
  funFacts: [
    { kind: 'A name from her daughter', text: 'Karin Nyman invented the name Pippi Longstocking while asking her mother for a story; Lindgren created the character around that unusual name.', source: source('Astrid Lindgren, The story behind Pippi', 'https://www.astridlindgren.com/ch-en-gb/characters/pippi-longstocking/historien-bakom-pippi') },
    { kind: 'A rejected first manuscript', text: 'A publisher rejected Lindgren’s first Pippi manuscript as too controversial for children. She revised it and submitted it to Rabén & Sjögren’s 1945 writing competition, where it won first prize.', source: source('Astrid Lindgren, Career', 'https://www.astridlindgren.com/gb/about-astrid-lindgren/career') },
    { kind: 'Writer and editor', text: 'Lindgren became a specialist editor of children’s literature at Rabén & Sjögren and helped shape Swedish children’s publishing as well as writing its best-known books.', source: source('Astrid Lindgren, About Astrid Lindgren', 'https://www.astridlindgren.com/se-en-gb/about-astrid-lindgren') }
  ],
  influenceNote: 'Lindgren transformed children’s literature through humor, irreverence, strong child perspectives, and imaginative freedom. Her books have traveled widely in translation, while her public advocacy extended the independent spirit of her fiction into debates about children’s lives and rights.',
  signatureTerm: { term: 'Child-centered comedy', summary: 'Humor that lets children’s imagination and judgment challenge adult rules and assumptions.', text: 'Pippi’s comic independence reverses the usual balance between adult authority and childhood, inviting readers to question which rules are fair and which simply protect convention.' }
};

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 4 author profiles.`);
