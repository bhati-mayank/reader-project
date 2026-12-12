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
  'Red Sorghum (Mo Yan)': {
    description: 'Told in nonlinear recollections across three generations, Mo Yan’s novel follows a family in rural Shandong through the violence and dislocation of the 1930s. Sorghum fields form the landscape of both livelihood and resistance as Japanese invasion and internal conflict reach the village. The family story is at once intimate and mythic: memory moves between tenderness, brutality, and folklore rather than offering a clean heroic account of wartime life.',
    context: 'The novel’s Chinese title, *Hong gaoliang jiazu*, means “Red Sorghum Clan.” Howard Goldblatt translated the English edition, which adapts the novel’s family story and rural Shandong setting for English-language readers. Mo Yan received the 2012 Nobel Prize in Literature; this book was also adapted into Zhang Yimou’s 1987 film *Red Sorghum*.',
    src: source('Penguin Random House, Red Sorghum; Nobel Prize, Mo Yan', 'https://www.penguinrandomhouse.com/books/315347/red-sorghum-by-mo-yan/'),
    fact: 'Zhang Yimou’s film adaptation won the Golden Bear at the 1988 Berlin International Film Festival, helping bring the novel’s title into international view.',
    factSrc: source('Penguin Random House, Red Sorghum; Berlin International Film Festival archive', 'https://www.penguinrandomhouse.com/books/315347/red-sorghum-by-mo-yan/'),
    pending: 'Quotation pending: the English text is Howard Goldblatt’s translation; verify any line against the catalog’s edition.'
  },
  'Life and Death Are Wearing Me Out (Mo Yan)': {
    description: 'After he is executed during land reform, landowner Ximen Nao returns to his village through successive animal lives, beginning as a donkey and continuing through the farmyard creatures around him. Each new vantage point brings him into contact with the people and upheavals reshaping the countryside across five decades. Mo Yan combines reincarnation, village humor, and historical change in an exuberant story whose shifting narrators keep political history close to the texture of ordinary life.',
    context: 'First published in Chinese in 2006, the novel was translated into English by Howard Goldblatt. Ximen Nao’s repeated rebirths give a single rural community an animal chorus of narrators; the English translation won the inaugural Newman Prize for Chinese Literature in 2009.',
    src: source('Skyhorse Publishing, Life and Death Are Wearing Me Out; University of Notre Dame, Howard Goldblatt and the Newman Prize', 'https://www.skyhorsepublishing.com/sky-pony-press/9781628729405/life-and-death-are-wearing-me-out/'),
    fact: 'Goldblatt’s English translation won the inaugural Newman Prize for Chinese Literature in 2009.',
    factSrc: source('University of Notre Dame, Professor From Notre Dame Translates Nobel Winner’s Novels', 'https://al.nd.edu/news/latest-news/professor-from-notre-dame-translates-nobel-winners-novels/'),
    pending: 'Quotation pending: confirm the English translation and page in the catalog’s edition.'
  },
  'To Live (Yu Hua)': {
    description: 'A traveling collector of folk songs meets Fugui, an old peasant who recounts the life that brought him from reckless privilege to a rural existence shaped by war, political campaigns, and family loss. Fugui tells his story without turning suffering into a lesson or a claim to heroism; his attachment to the simple act of continuing gives the novel its quiet force. Yu Hua’s restrained frame narrative holds a family’s intimate history against the sweeping changes of twentieth-century China.',
    context: 'Published in 1993, *To Live* is translated into English by Michael Berry. Its frame begins with a narrator gathering folk songs in the countryside, then gives much of the novel to Fugui’s own recollections. Zhang Yimou adapted it as a 1994 film; the novel and film are distinct works with different publication and censorship histories.',
    src: source('National Endowment for the Arts, To Live Big Read guide', 'https://www.arts.gov/initiatives/nea-big-read/live'),
    fact: 'Yu has said that an American folk song, “Old Black Joe,” helped spark the novel’s idea of a person who endures hardship yet remains kind.',
    factSrc: source('National Endowment for the Arts, To Live Big Read guide', 'https://www.arts.gov/initiatives/nea-big-read/live'),
    quote: { text: 'Just as a mother beckons her children, so the earth beckoned the coming of night.', attribution: 'A line from the novel; translated by Michael Berry', source: source('National Endowment for the Arts, To Live Big Read guide', 'https://www.arts.gov/initiatives/nea-big-read/live') },
    pending: 'Quotation pending: the NEA guide verifies a Michael Berry translation excerpt; use a quotation only after confirming it matches the catalog’s edition.'
  },
  'Brothers (Yu Hua)': {
    description: 'Baldy Li and Song Gang become stepbrothers in a small town and grow up through the Cultural Revolution, reform, and the rush of commercial life that follows. Their closeness is repeatedly tested by changes in what their community rewards, and the novel shifts between grotesque comedy and bleak social observation as each brother tries to find his place. Yu Hua uses their diverging fortunes to expose the absurdities of rapid change without reducing either man to a simple emblem.',
    context: 'The English edition was translated from Chinese by Eileen Cheng-yin Chow and Carlos Rojas. Published in two parts in Chinese in 2005–06 and in English as a large single-volume novel, *Brothers* spans the Cultural Revolution and the later market era; its deliberately comic and grotesque episodes are part of its satirical method.',
    src: source('Publishers Weekly, Brothers; Association for Asian Studies, Brothers teaching guide', 'https://www.publishersweekly.com/9780375424991'),
    fact: 'The English translation was a finalist for the 2010 Man Asian Literary Prize.',
    factSrc: source('National Endowment for the Arts, Yu Hua author profile', 'https://www.arts.gov/initiatives/nea-big-read/live'),
    pending: 'Quotation pending: the English edition is translated by Eileen Cheng-yin Chow and Carlos Rojas; verify any quotation against the relevant part and page.'
  },
  'Love in a Fallen City (Eileen Chang)': {
    description: 'In the title novella, divorced Shanghai woman Bai Liusu and overseas Chinese bachelor Fan Liuyuan approach marriage from different positions and with different expectations. Their courtship moves between family negotiation and the unsettled cities of Shanghai and Hong Kong, where social status and private desire are hard to separate. The English collection also gathers five other stories, giving readers Chang’s sharp, often ironic studies of love, family power, and women’s limited room to maneuver.',
    context: 'The English collection brings together six stories first published in Chinese in the 1940s; the title novella, *Qingcheng zhi lian*, is often rendered “Love in a Fallen City.” Karen S. Kingsbury translated the collection with Eileen Chang. The title story links a romance to the fall of Hong Kong under Japanese attack, while the collection ranges across other domestic and wartime settings.',
    src: source('New York Review Books, Love in a Fallen City; University of Hong Kong, Eileen Chang archive feature', 'https://www.nyrb.com/products/love-in-a-fallen-city'),
    fact: 'The title novella makes wartime Hong Kong part of a love story rather than a distant backdrop; the novel was published in Chang’s 1943 collection *Chuanqi* (translated as *Romances*).',
    factSrc: source('University of Hong Kong, Portrait of the Artist as a Young Woman', 'https://bulletin.hku.hk/arts-culture/portrait-of-the-artist-as-a-young-woman/'),
    pending: 'Quotation pending: Karen S. Kingsbury and Chang’s English versions must be checked against the chosen NYRB edition and page.'
  },
  'Lust, Caution (Eileen Chang)': {
    description: 'In Japanese-occupied Shanghai, student Wong Chia Chi joins a resistance plot that places her in the path of Mr. Yee, a powerful official working with the occupation government. Their encounters move through guarded social settings and interrogations, where political calculation and mutual attraction grow difficult to disentangle. Chang’s novella turns espionage into an intimate study of performance, desire, and the danger of mistaking a role for a self.',
    context: 'Eileen Chang’s Chinese-language novella was first published in 1979, decades after she wrote it; Ang Lee’s film adaptation appeared in 2007. The 2008 Pantheon edition lists both Chang and screenwriter Wang Hui Ling, and its marketing connects the story with the film; readers should check the specific edition to distinguish Chang’s fiction from screenplay or supplemental material.',
    src: source('Penguin Random House, Lust, Caution; University of Hong Kong, Portrait of the Artist as a Young Woman', 'https://www.penguinrandomhouse.com/books/656275/lust-caution-by-eileen-chang/'),
    fact: 'Chang’s novella was the basis for Ang Lee’s 2007 film, which brought the title to a much wider international audience.',
    factSrc: source('Penguin Random House, Lust, Caution', 'https://www.penguinrandomhouse.com/books/656275/lust-caution-by-eileen-chang/'),
    pending: 'Quotation pending: the catalog does not identify which English translation or text edition it uses.'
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
  if (item.quote && !record.quote?.source?.url) record.quote = item.quote;
  if (item.pending && !record.quote?.source?.url) record.notes.push({ label: 'Quotation status', text: item.pending });
  updated++;
}
if (updated !== Object.keys(entries).length) throw new Error(`Updated ${updated}/${Object.keys(entries).length} books`);
authors['Mo Yan'] = {
  born: 'Born Guan Moye in 1955 in Gaomi County, Shandong, China.',
  lifeNote: 'Mo Yan, born Guan Moye, grew up in a farming family in Shandong and left school during the Cultural Revolution. He worked in the fields and later joined the People’s Liberation Army, where he resumed his education and began writing. His pen name means “don’t speak,” a self-mocking choice he has explained in his Nobel lecture. Novels such as *Red Sorghum* and *Life and Death Are Wearing Me Out* draw on village life and local storytelling while moving freely among history, folklore, grotesque comedy, and fantasy. The Swedish Academy awarded him the 2012 Nobel Prize in Literature for fiction that “with hallucinatory realism merges folk tales, history and the contemporary.”',
  funFacts: [
    { kind: 'A pen name that jokes about his talkative nature', text: 'Mo Yan means “don’t speak”; in his Nobel lecture he described the name as an ironic form of self-mockery.', source: source('Nobel Prize, Mo Yan Nobel Lecture', 'https://www.nobelprize.org/uploads/2018/06/yan-lecture_en.pdf') },
    { kind: 'Writing began after interrupted schooling', text: 'During the Cultural Revolution, Mo Yan left school and worked as a farm laborer before later joining the army and returning to study.', source: source('The Chinese University of Hong Kong, Mo Yan honorary graduate profile', 'https://cong.cuhk.edu.hk/hongrads/215') },
    { kind: 'International recognition for a hybrid literary world', text: 'The Nobel Prize cited his blending of folk tales, history, and contemporary life through “hallucinatory realism.”', source: source('Nobel Prize, Mo Yan 2012 Nobel Prize motivation', 'https://www.nobelprize.org/prizes/literature/2012/yan/facts/') }
  ],
  factSources: [source('Nobel Prize, Mo Yan Nobel Lecture and Prize motivation', 'https://www.nobelprize.org/prizes/literature/2012/yan/lecture/'), source('Penguin Random House, Red Sorghum', 'https://www.penguinrandomhouse.com/books/315347/red-sorghum-by-mo-yan/'), source('The Chinese University of Hong Kong, Mo Yan honorary graduate profile', 'https://cong.cuhk.edu.hk/hongrads/215')],
  influenceNote: 'Mo Yan is one of the most internationally recognized contemporary Chinese novelists. His fiction draws from the oral culture and rural history of Shandong while joining realism to the grotesque and fantastical; debate about the relationship between literary form, political history, and public life is part of how his work is read.',
  signatureTerm: { term: 'Hallucinatory realism', summary: 'A narrative mode in which realistic social history meets folklore, bodily excess, and impossible events.', text: 'The Nobel Committee used this phrase for Mo Yan’s way of joining folk stories and historical experience to contemporary fiction.' }
};
authors['Yu Hua'] = {
  born: 'Born in Hangzhou, Zhejiang, China, in 1960.',
  lifeNote: 'Yu Hua grew up in Zhejiang during the Cultural Revolution and worked as a dentist for five years before becoming a full-time writer in 1983. His early fiction became known for its abrasive, formally experimental style; novels such as *To Live* and *Brothers* later joined that sharpness to expansive accounts of ordinary people facing political upheaval and rapid social change. Yu’s work often moves between brutal events and dry or absurd humor, keeping private lives at the center of modern history. His novels have been translated widely and adapted for film, theater, and television.',
  funFacts: [
    { kind: 'A dentist before a full-time writing career', text: 'Yu trained and worked as a dentist for five years before writing became his profession.', source: source('National Endowment for the Arts, To Live Big Read guide; eZhejiang, Yu Hua', 'https://www.arts.gov/initiatives/nea-big-read/live') },
    { kind: 'A career that began with short fiction', text: 'Yu published his first short story in 1983 and became a full-time writer later that year.', source: source('eZhejiang, Yu Hua', 'https://www.ezhejiang.gov.cn/2021-04/07/c_609153.htm') },
    { kind: 'Film brought To Live to an international audience', text: 'Zhang Yimou’s 1994 adaptation of *To Live* won major awards at Cannes, extending the novel’s international readership.', source: source('National Endowment for the Arts, To Live Big Read guide', 'https://www.arts.gov/initiatives/nea-big-read/live') }
  ],
  factSources: [source('National Endowment for the Arts, To Live Big Read guide', 'https://www.arts.gov/initiatives/nea-big-read/live'), source('eZhejiang, Yu Hua', 'https://www.ezhejiang.gov.cn/2021-04/07/c_609153.htm')],
  influenceNote: 'Yu Hua is a major contemporary Chinese novelist whose fiction has carried the disruptions of twentieth-century history into international literary conversation. His books combine formal experimentation, dark comedy, and empathy for ordinary lives; *To Live* and *Brothers* show how large political and economic changes register within families.',
  signatureTerm: { term: 'Darkly comic social realism', summary: 'A story of ordinary people and historical change told through a blend of stark realism and absurd humor.', text: 'Yu’s comic episodes do not cancel suffering; their absurdity can expose how political upheaval reshapes intimate life.' }
};
authors['Eileen Chang'] = {
  born: 'Born in Shanghai in 1920 · died in Los Angeles in 1995.',
  lifeNote: 'Eileen Chang, also known as Zhang Ailing, began publishing fiction and essays in Japanese-occupied Shanghai in the early 1940s. After attending the University of Hong Kong, she returned to Shanghai when the Japanese occupation interrupted her studies; urban life in Shanghai and Hong Kong became a defining setting for her writing. Her stories examine love, family, money, and gender with a blend of lyricism, irony, and psychological precision. Chang moved to Hong Kong in 1952 and later settled in the United States, where she continued to write and translate. Her reputation has grown across Chinese-language readers and international audiences through new translations.',
  funFacts: [
    { kind: 'A student when war changed her course', text: 'Chang enrolled at the University of Hong Kong in 1939; the 1941 battle and occupation interrupted her studies and sent her back to Shanghai.', source: source('University of Hong Kong, Portrait of the Artist as a Young Woman', 'https://bulletin.hku.hk/arts-culture/portrait-of-the-artist-as-a-young-woman/') },
    { kind: 'Stories of two cities', text: 'Shanghai and Hong Kong became recurring settings whose social contrasts shape several of Chang’s best-known early stories.', source: source('University of Hong Kong, Portrait of the Artist as a Young Woman', 'https://bulletin.hku.hk/arts-culture/portrait-of-the-artist-as-a-young-woman/') },
    { kind: 'Writer, translator, and essayist', text: 'Chang’s work included fiction, essays, screenplays, and translation; she also completed an English translation of the late Qing novel *The Sing-song Girls of Shanghai*.', source: source('Chinese University of Hong Kong, Renditions, Eileen Chang', 'https://www.cuhk.edu.hk/rct/renditions/authors/zhangal.html') }
  ],
  factSources: [source('University of Hong Kong, Portrait of the Artist as a Young Woman', 'https://bulletin.hku.hk/arts-culture/portrait-of-the-artist-as-a-young-woman/'), source('Chinese University of Hong Kong, Renditions, Eileen Chang', 'https://www.cuhk.edu.hk/rct/renditions/authors/zhangal.html'), source('New York Review Books, Eileen Chang', 'https://www.nyrb.com/collections/eileen-chang')],
  influenceNote: 'Chang is one of the central Chinese-language writers of the twentieth century. Her fiction gives private desire and family negotiation the same weight as war and political change, and her exacting, modern prose has traveled widely through translation. Her work remains important to the study of gender, urban culture, and the everyday experience of historical upheaval.',
  signatureTerm: { term: 'Domestic modernity', summary: 'Modern social change registered through family relationships, romance, money, and everyday life.', text: 'Chang’s stories make the home and the courtship plot places where political disruption, gender expectations, and individual choices meet.' }
};
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(bookPath, JSON.stringify(books, null, 2) + '\n');
fs.writeFileSync(authorPath, JSON.stringify(authors, null, 2) + '\n');
console.log(`Updated ${updated} books and 3 author profiles.`);
