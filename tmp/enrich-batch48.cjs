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
const nlb = source('National Library Board Singapore, Four Great Classic Novels', 'https://www.nlb.gov.sg/main/about-us/press-room-and-publications/media-releases/2025/-/media/1D48ACCB11944ACC92054DCA9916B377.ashx');
const entries = {
  'Dream of the Red Chamber (Cao Xueqin)': {
    description: 'The Jia family’s impressive household conceals the fragility of its status, while young Jia Baoyu grows up among the girls and women whose inner lives give the novel its emotional center. His closeness to Lin Daiyu and Xue Baochai unfolds alongside feasts, poems, household duties, and the pressures of a large Qing dynasty family. The book’s intimate attention to feeling and social rank turns the decline of one household into a richly detailed portrait of a world passing away.',
    context: 'Also known as *The Story of the Stone*, the novel follows Jia Baoyu and the women of his extended family. It grew from an unfinished manuscript by Cao Xueqin; the familiar 120-chapter text includes a final forty chapters traditionally associated with Gao E, though their authorship and relation to Cao’s surviving text remain subjects of scholarship.',
    src: source('National Palace Museum, The Splendor of Dream of the Red Chamber; National Library Board Singapore, Four Great Classic Novels', 'https://theme.npm.edu.tw/NPMdreamredchamber/en'),
    fact: 'The book also circulated under the title *The Story of the Stone*; a National Palace Museum exhibition traces its setting and material world through the novel’s prominence in Qing culture.',
    factSrc: source('National Palace Museum, The Splendor of Dream of the Red Chamber', 'https://theme.npm.edu.tw/NPMdreamredchamber/en/page-2'),
    pending: 'Quotation pending: identify the English translation and volume used by the catalog; the novel exists in substantially different translated editions.'
  },
  'Romance of the Three Kingdoms (Luo Guanzhong)': {
    description: 'As the Han dynasty loses its grip, rival leaders and armies struggle to shape the empire that will follow. The novel follows shifting alliances, campaigns, and acts of loyalty across the era of the Three Kingdoms, turning political conflict into an expansive story about ambition, strategy, and the costs of power. It draws on history and older storytelling traditions, but its famous episodes belong to a literary retelling rather than a neutral chronicle.',
    context: 'The received novel, traditionally attributed to Luo Guanzhong, dramatizes the final years of the Han and the division of the empire among Wei, Shu, and Wu. Its familiar 120-chapter form combines historical materials with invention and later textual editing; translations and chapter divisions can vary by edition.',
    src: source('University of California Press, Three Kingdoms: A Historical Novel', 'https://www.ucpress.edu/book/9780520225039/three-kingdoms-a-historical-novel'),
    fact: 'The novel has remained influential across East Asia and is often read as both a foundational work of Chinese popular fiction and a dramatic, partly fictionalized account of political history.',
    factSrc: source('University of California Press, Three Kingdoms: A Historical Novel', 'https://www.ucpress.edu/book/9780520225039/three-kingdoms-a-historical-novel'),
    pending: 'Quotation pending: English wording differs across translations and recensions; verify a specific edition before quoting.'
  },
  "Journey to the West (Wu Cheng'en)": {
    description: 'The monk Tang Sanzang travels west to obtain Buddhist scriptures, accompanied by the unruly Monkey King Sun Wukong, Pigsy, and Sandy. Their pilgrimage becomes a sequence of comic tests, supernatural dangers, and lessons in discipline and cooperation. The novel builds on stories about the historical monk Xuanzang’s journey to India, but transforms that expedition into a world of demons, immortals, and a hero whose immense power is matched by his impulsiveness.',
    context: 'A late-Ming novel traditionally attributed to Wu Cheng’en, *Journey to the West* fictionalizes the seventh-century monk Xuanzang’s pilgrimage to India for Buddhist scriptures. The received story is a literary fantasy, not a historical account of the journey; English editions vary between full translations and abridgments.',
    src: nlb,
    fact: 'The Monkey King and his companions became independent cultural figures beyond the novel, which remains one of China’s best-known classical narratives.',
    factSrc: source('National Library Board Singapore, Four Great Classic Novels; Columbia University, Asia for Educators, The Origins of the Story', 'https://www.nlb.gov.sg/main/about-us/press-room-and-publications/media-releases/2025/-/media/1D48ACCB11944ACC92054DCA9916B377.ashx'),
    pending: 'Quotation pending: the catalog does not identify a complete or abridged translation; quote only after confirming the edition and translator.'
  },
  "Water Margin (Shi Nai'an)": {
    description: 'A hundred and eight outlaws gather at Mount Liang after a succession of grievances, injustices, and clashes with corrupt officials. Their refuge becomes the center of a sprawling story about loyalty and rebellion, where the bonds among the band grow as complicated as their encounters with the state. The novel’s heroes can resist injustice and commit violence in the same breath, keeping the question of righteous resistance unsettled.',
    context: 'Also published in English as *Outlaws of the Marsh* and *All Men Are Brothers*, this early Chinese vernacular novel took shape across versions and editions. Shi Nai’an is the traditional attribution; some accounts also credit Luo Guanzhong, and the exact authorship and history of the received text remain debated. The plot is set under the Northern Song and centers on the Liangshan outlaws.',
    src: source('Library of Congress, The Story of Water Margin; National Library Board Singapore, Four Great Classic Novels', 'https://blogs.loc.gov/international-collections/2017/07/the-story-of-water-margin-%E6%B0%B4%E6%BB%B8%E5%82%B3/'),
    fact: 'English translations use several different titles, including *Water Margin*, *Outlaws of the Marsh*, and Pearl S. Buck’s *All Men Are Brothers*; they also reflect different chapter recensions.',
    factSrc: source('Library of Congress, The Story of Water Margin', 'https://blogs.loc.gov/international-collections/2017/07/the-story-of-water-margin-%E6%B0%B4%E6%BB%B8%E5%82%B3/'),
    pending: 'Quotation pending: the catalog does not identify the title or recension of its English text; several complete and abridged translations exist.'
  },
  'The True Story of Ah Q (Lu Xun)': {
    description: 'Ah Q is a poor, rootless laborer in a small Chinese town whose humiliations he repeatedly reframes as victories in his own mind. Lu Xun’s satire follows the gap between Ah Q’s consoling self-image and the social forces that keep him powerless, exposing both personal self-deception and a community’s habits of hierarchy. The novella is deliberately uncomfortable: its comedy turns into a critique of the structures that make people complicit in their own defeat.',
    context: 'Lu Xun’s novella first appeared as a newspaper serial in Beijing in 1921–22 and was collected in book form in 1923. Its central phrase, “spiritual victory,” is a critical shorthand for Ah Q’s habit of mentally recasting losses as triumphs, rather than a clinical diagnosis or an uncomplicated national allegory. Recent English translations differ in how they render the title character’s name and voice.',
    src: source('Raven Press, The True Story of Ah Q', 'https://ravn.press/books/the-true-story-of-ah-q'),
    fact: 'Lu Xun’s new prose fiction helped shape modern Chinese literature during the New Culture era; “The True Story of Ah Q” remains among his most discussed works.',
    factSrc: source('Brandeis University, Lu Xun (Zhou Shuren); Raven Press, The True Story of Ah Q', 'https://scholarworks.brandeis.edu/esploro/outputs/encyclopediaEntry/Lu-Xun-Zhou-Shuren/9924086576201921'),
    pending: 'Quotation pending: translations by Gladys Yang and Yang Xianyi, William Lyell, and newer translators differ; select and verify a named edition first.'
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
authors['Cao Xueqin'] = {
  born: 'Born sometime in the early eighteenth century; died c. 1763. Exact dates remain uncertain.',
  lifeNote: 'Cao Xueqin is known chiefly through the unfinished novel *Dream of the Red Chamber*, also called *The Story of the Stone*. He wrote from experience of a once-prosperous family whose fortunes had declined, but scholars caution against treating the novel as direct autobiography. The received text has 120 chapters; Cao’s surviving manuscript is generally associated with its first eighty, while the final forty were published later under circumstances that continue to be debated. The novel’s psychological depth, poetry, and close attention to women’s lives made it a landmark of Qing fiction and a lasting object of Chinese literary scholarship.',
  funFacts: [
    { kind: 'An unfinished masterpiece', text: 'Cao died before completing the version now commonly read; the familiar 120-chapter text includes a later continuation whose authorship has been debated.', source: source('National Palace Museum, The Splendor of Dream of the Red Chamber; EBSCO, Cao Xueqin', 'https://theme.npm.edu.tw/NPMdreamredchamber/en') },
    { kind: 'Another title remembers the novel’s origin', text: 'The work circulated under the title *The Story of the Stone* as well as *Dream of the Red Chamber*.', source: source('National Palace Museum, The Splendor of Dream of the Red Chamber', 'https://theme.npm.edu.tw/NPMdreamredchamber/en/page-2') }
  ],
  factSources: [source('National Palace Museum, The Splendor of Dream of the Red Chamber', 'https://theme.npm.edu.tw/NPMdreamredchamber/en'), source('EBSCO, Cao Xueqin', 'https://www.ebsco.com/research-starters/history/cao-xueqin/')],
  influenceNote: 'Cao’s novel is widely regarded as a peak of classical Chinese fiction. Its interwoven domestic plots, poetic scenes, and psychologically varied women give readers an unusually detailed view of Qing elite life and the costs of family status.',
  signatureTerm: { term: 'Family novel', summary: 'A narrative in which household relationships and the management of a family become a broad social portrait.', text: 'Cao makes the Jia household an entire narrative world, so changes in rank, affection, money, and daily routine carry historical weight.' }
};
authors['Luo Guanzhong'] = {
  born: 'Traditionally placed in the late Yuan or early Ming period; exact biographical dates and details are uncertain.',
  lifeNote: 'Luo Guanzhong is traditionally credited with *Romance of the Three Kingdoms*, one of the most influential works of Chinese popular fiction. The novel draws on historical chronicles, regional storytelling, and dramatic tradition to narrate the final Han years and the era of the rival kingdoms. The author’s life is poorly documented, and modern scholarship treats the attribution and the work’s textual development with care rather than assuming a single, fully documented authorial act. The received novel has been revised and republished over centuries, and translations differ in their treatment of its historical and literary layers.',
  funFacts: [
    { kind: 'A story shaped across genres', text: 'The novel combines historical material with long-standing popular stories and a dramatic narrative structure.', source: source('University of California Press, Three Kingdoms: A Historical Novel', 'https://www.ucpress.edu/book/9780520225039/three-kingdoms-a-historical-novel') },
    { kind: 'A debated attribution', text: 'Luo is the traditional author of *Romance of the Three Kingdoms*; the sparse historical record makes confident biographical claims difficult.', source: source('University of California Press, Three Kingdoms: A Historical Novel; Library of Congress, The Story of Water Margin', 'https://www.ucpress.edu/book/9780520225039/three-kingdoms-a-historical-novel') }
  ],
  factSources: [source('University of California Press, Three Kingdoms: A Historical Novel', 'https://www.ucpress.edu/book/9780520225039/three-kingdoms-a-historical-novel')],
  influenceNote: 'The novel traditionally attributed to Luo helped establish the historical novel as a powerful form in Chinese literature and influenced storytelling across East Asia. Its alliance politics, strategic debates, and memorable figures continue to shape popular understandings of the Three Kingdoms era, though its fiction should not be mistaken for a primary historical record.',
  signatureTerm: { term: 'Historical romance', summary: 'A literary retelling that combines recognizable historical events with plot, characterization, and inherited story traditions.', text: 'The novel’s historical framework gives scale to a story whose loyalties and rivalries are shaped by literary invention.' }
};
authors["Wu Cheng'en"] = {
  born: 'Traditionally identified as a Ming-dynasty writer; exact dates and aspects of the attribution remain uncertain.',
  lifeNote: 'Wu Cheng’en is traditionally identified as the author of *Journey to the West*, though the novel grew from a much older body of Buddhist pilgrimage stories, performance, and popular folklore. The work reimagines the monk Xuanzang’s journey to India as a fantastical pilgrimage with the Monkey King, Pigsy, and Sandy. Wu’s biography is comparatively sparse, so accounts of his personal life should be treated cautiously. Whatever the precise history of authorship, the received novel became one of the central works of Chinese fiction and helped shape the region’s enduring Monkey King tradition.',
  funFacts: [
    { kind: 'A pilgrimage transformed by storytelling', text: 'The novel fictionalizes the seventh-century monk Xuanzang’s journey to India to obtain Buddhist scriptures.', source: nlb },
    { kind: 'Traditional attribution, complex origins', text: 'Wu is the conventional author attribution, but the story draws on a long prehistory of religious accounts and popular storytelling.', source: source('Columbia University, Asia for Educators, The Origins of the Story; National Library Board Singapore, Four Great Classic Novels', 'https://afe.easia.columbia.edu/cosmos/main/using_monkey.pdf') }
  ],
  factSources: [nlb, source('Columbia University, Asia for Educators, The Origins of the Story', 'https://afe.easia.columbia.edu/cosmos/main/using_monkey.pdf')],
  influenceNote: 'The received *Journey to the West* is a foundational work of Chinese fantasy and a major source for the Monkey King’s later life in East Asian literature, theater, and popular culture. Its blend of satire, Buddhist and Daoist imagery, episodic adventure, and comic characterization has made it accessible to readers in many forms and adaptations.',
  signatureTerm: { term: 'Pilgrimage narrative', summary: 'A journey structured by trials that can test spiritual discipline as much as physical endurance.', text: 'The westward quest provides a frame for comic episodes in which the travelers’ failings and gifts matter as much as the destination.' }
};
authors["Shi Nai'an"] = {
  born: 'Biography and dates are unverified; Shi Nai’an is the traditional name attached to *Water Margin*.',
  lifeNote: 'Shi Nai’an is the conventional author name for *Water Margin*, but little reliable biographical information survives, and scholars continue to discuss the work’s development and authorship. The novel evolved through multiple versions and was traditionally associated at different points with Shi Nai’an and Luo Guanzhong. Its broad story follows a community of outlaws under the Northern Song, testing the boundary between loyalty, rebellion, and justice. The Library of Congress describes the work as a long-lived classic whose versions and translations traveled widely across East Asia and later into global readership.',
  funFacts: [
    { kind: 'An uncertain author behind a famous book', text: 'The received novel is traditionally ascribed to Shi Nai’an and sometimes jointly associated with Luo Guanzhong; this attribution history is part of its textual story.', source: source('Library of Congress, The Story of Water Margin', 'https://blogs.loc.gov/international-collections/2017/07/the-story-of-water-margin-%E6%B0%B4%E6%BB%B8%E5%82%B3/') },
    { kind: 'More than one English title', text: 'Readers encounter the novel as *Water Margin*, *Outlaws of the Marsh*, or *All Men Are Brothers*, among other title choices.', source: source('Library of Congress, The Story of Water Margin', 'https://blogs.loc.gov/international-collections/2017/07/the-story-of-water-margin-%E6%B0%B4%E6%BB%B8%E5%82%B3/') }
  ],
  factSources: [source('Library of Congress, The Story of Water Margin', 'https://blogs.loc.gov/international-collections/2017/07/the-story-of-water-margin-%E6%B0%B4%E6%BB%B8%E5%82%B3/')],
  influenceNote: 'The novel has helped define the long Chinese tradition of vernacular fiction and remains influential through its memorable band of outlaws and its unresolved portrayal of rebellion. Because its textual history is layered, its cultural legacy is best discussed alongside its recensions, adaptations, and variable English titles.',
  signatureTerm: { term: 'Vernacular epic', summary: 'An expansive prose narrative shaped by accessible storytelling, multiple episodes, and a broad social world.', text: 'The novel’s many linked outlaw stories let it move between personal grievance, collective loyalty, political violence, and popular memory.' }
};
authors['Lu Xun'] = {
  born: 'Born Zhou Shuren on 25 September 1881 in Shaoxing, Zhejiang, China · died 19 October 1936 in Shanghai.',
  lifeNote: 'Lu Xun, the pen name of Zhou Shuren, trained in medicine in Japan before deciding that literature and social criticism were more urgent forms of work. His fiction, essays, and translations helped transform modern Chinese writing during the New Culture movement. “Diary of a Madman” (1918) is widely regarded as an early landmark of modern vernacular fiction; “The True Story of Ah Q” turned social criticism into a bitterly comic portrait of self-deception and powerlessness. Lu Xun’s literary stature has endured, though his legacy has also been shaped by changing political uses of his writing.',
  funFacts: [
    { kind: 'A medical student who changed course', text: 'After studying medicine in Japan, Zhou Shuren turned to writing and criticism, using literature to address the cultural questions of his time.', source: source('Brandeis University, Lu Xun (Zhou Shuren)', 'https://scholarworks.brandeis.edu/esploro/outputs/encyclopediaEntry/Lu-Xun-Zhou-Shuren/9924086576201921') },
    { kind: 'A formative voice in New Culture writing', text: 'Lu Xun became one of the founding figures associated with China’s New Culture movement and modern literary writing.', source: source('Brandeis University, Lu Xun (Zhou Shuren)', 'https://scholarworks.brandeis.edu/esploro/outputs/encyclopediaEntry/Lu-Xun-Zhou-Shuren/9924086576201921') },
    { kind: 'Ah Q first appeared in serial form', text: 'The novella ran in a Beijing newspaper in 1921–22 before appearing as a book in 1923.', source: source('Raven Press, The True Story of Ah Q', 'https://ravn.press/books/the-true-story-of-ah-q') }
  ],
  factSources: [source('Brandeis University, Lu Xun (Zhou Shuren)', 'https://scholarworks.brandeis.edu/esploro/outputs/encyclopediaEntry/Lu-Xun-Zhou-Shuren/9924086576201921'), source('Raven Press, The True Story of Ah Q', 'https://ravn.press/books/the-true-story-of-ah-q')],
  influenceNote: 'Lu Xun is widely regarded as a central architect of modern Chinese literature. His economical, sharply ironic prose helped establish vernacular fiction as a vehicle for public argument, while his essays and stories continue to invite debate about social reform, national identity, and the political uses of literary legacy.',
  signatureTerm: { term: 'Spiritual victory', summary: 'A self-protective story that reframes defeat as success, particularly associated with Ah Q.', text: 'The phrase captures Ah Q’s way of converting humiliation into imagined triumph; it is a satirical device in the novella, not a neutral description of Chinese people.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 5 author profiles.`);
