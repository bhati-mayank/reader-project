# Catalog editorial coverage

This tracker counts the catalog loaded from `catalog-phase-one.json` through `catalog-phase-eight.json`, plus the starter titles in `seed.js`. Coverage uses `book-editorial.js`: author-qualified keys take priority, and curly title apostrophes also match straight-apostrophe note keys. A sourced quote counts only when it has quote text and a source URL; that structural count does not certify textual verification. An author profile counts when a catalog author has a supplemental `author-notes.json` entry. Generic book descriptions are the seed descriptions that begin with reusable placeholder language.

## Current coverage

Updated 13 December 2026 from a fresh in-memory seed of the current source files. These are reproducible source-catalog counts, not an inspection or modification of the personal database:

| Area | Coverage | Remaining |
| --- | ---: | ---: |
| Specific seed descriptions | 852 / 852 phase entries | 0 generic |
| Book synopsis records | 864 / 864 seeded entries | 0 missing |
| Sourced book quotations | 447 / 864 seeded entries | 417 missing |
| Supplemental author profiles | 443 / 443 seeded authors | 0 missing |
| North American sourced quotations | 275 / 275 seeded entries | 0 missing |

The eight phase files contain 852 entries, 828 distinct titles, and 436 authors. A fresh seed contains 864 books, 840 distinct titles, and 443 authors. North America has 275 books by 38 authors. Some titles occur under more than one author or in more than one phase; keep those works distinct when checking their notes and quotations. No North American entries remain marked `quote.status: "attributed"`. The latest batch supplies 39 checked Faulkner, Whitman, and Le Guin passages, including all 32 new runtime entries. This does not imply a fresh primary-edition collation of every regional entry. Published reproductions are explicitly identified as such, with edition-dependent page caveats where needed. Whitman’s war collection and its separately titled supplement overlap with the evolving Leaves of Grass. Sequel to Drum-Taps was bound with the second issue of Drum-Taps; its separate reading entry does not imply an independently issued volume. Earlier batch counts below are historical snapshots.

## Completed batches

### Batch 1 — Pushkin and Gogol

- Replaced generic descriptions and synopses for *Eugene Onegin*, *The Captain's Daughter*, *Dead Souls*, and *The Overcoat*.
- Added sourced title context, short quotations with edition or translator attribution, and work-specific facts.
- Added researched supplemental profiles for Alexander Pushkin and Nikolai Gogol. Gogol’s Ukrainian origins and Russian-language literary career are both stated; disputed motives and the unverified Dostoevsky saying are explicitly qualified.
- Sources include Project Gutenberg editions, the University of Pennsylvania, the Encyclopedia of Ukraine, Cambridge University Press, the Library of Congress, and a peer-reviewed journal.

### Batch 2 — Turgenev and Chekhov

- Replaced generic descriptions and strengthened work notes for *Fathers and Sons*, *First Love*, *Selected Stories*, *The Cherry Orchard*, and *Three Sisters*.
- Added verified translator-attributed quotations for *First Love*, *The Cherry Orchard*, and *Three Sisters*. Kept an edition-specific quotation absent for *Selected Stories* because the anthology contents depend on the edition.
- Added researched author profiles covering Turgenev's European readership and treatment of serfdom, and Chekhov's medical practice, Sakhalin investigation, and theatrical legacy.
- Qualified the autobiographical claim about *First Love* and distinguished later critical terms from labels coined by the authors.
- Sources include Project Gutenberg, Penguin Random House, Encyclopaedia Britannica, Cambridge University Press, the Royal Society of Medicine, and the Moscow Art Theatre.

### Batch 3 — Bulgakov and Goncharov

- Replaced generic descriptions and strengthened work notes for *The Master and Margarita*, *The White Guard*, and *Oblomov*.
- Added a source-checked quotation from C. J. Hogarth’s 1915 *Oblomov* translation. Left quotations for the two Bulgakov novels absent and explicitly noted that the catalog needs a named edition and translator before quoting.
- Added researched profiles for Mikhail Bulgakov and Ivan Goncharov, including Bulgakov’s Kyiv background and censorship history, and Goncharov’s voyage to Japan and *Oblomov*’s critical reception.
- Preserved the Kyiv setting and complex national/political context in Bulgakov’s profile and *The White Guard* description.
- Sources include Cambridge University Press, Encyclopedia of Modern Ukraine, Yale University Press, a peer-reviewed translation study, Project Gutenberg, and Cambridge’s *Slavic Review*.

### Batch 4 — Dostoevsky and Tolstoy catalog stage

- Replaced placeholder descriptions, author summaries, and generic themes for *The Brothers Karamazov*, *Crime and Punishment*, *The Idiot*, *Demons*, *War and Peace*, and *Resurrection*.
- Added a verified Pushkin epigraph to *Demons*, clearly attributed and identified as Constance Garnett’s 1916 rendering. Existing notes already contain edition-sourced quotations for the other five works.
- Added title context to *War and Peace* that qualifies the popular “War and the World” claim: modern spelling can obscure a historical distinction, but it is not a literal alternate title.
- Dostoevsky and Tolstoy already had supplemental author profiles; the catalog-facing biographies and reading routes now reflect their actual literary and historical context.
- Sources include Project Gutenberg, Penguin Random House’s *War and Peace* reader guide, academic studies of Russian literature and translation, and university press scholarship.

### Batch 5 — Sholokhov, Pasternak, and Nabokov

- Replaced placeholder descriptions, author summaries, and generic themes for *And Quiet Flows the Don*, *Doctor Zhivago*, *Pale Fire*, and *Lolita*.
- Added three sourced author profiles with specific life events and literary significance. Sholokhov’s authorship dispute is described as a debate; a peer-reviewed stylometric study is summarized with its limits rather than presenting plagiarism allegations as fact.
- Added a short opening quotation from the Richard Pevear and Larissa Volokhonsky translation of *Doctor Zhivago*. Left quotations for the other three works absent pending edition-level verification and marked that status in the notes.
- Added title context for *Pale Fire* and *Lolita*, and a contextual note for *And Quiet Flows the Don*’s authorship debate.
- Sources include the Library of Congress, Cornell University, the Poetry Foundation, Project and publisher excerpts, and peer-reviewed scholarship.

### Batch 6 — Solzhenitsyn, Platonov, Lermontov, Shalamov, and Grossman

- Replaced generic descriptions and themes for *The Gulag Archipelago*, *One Day in the Life of Ivan Denisovich*, *The Foundation Pit*, *Soul*, *A Hero of Our Time*, *Kolyma Tales*, and *Life and Fate*.
- Added five researched author profiles covering imprisonment and publication history, Platonov’s engineering work and unusual prose, Lermontov’s early death and narrative design, Shalamov’s camp experience and literary method, and Grossman’s war reporting and censorship.
- Added verified translated opening line from J. H. Wisdom and Marr Murray’s *A Hero of Our Time*, attributed to the frame narrator. Other quotations remain absent pending named-edition checks.
- Added title context for *The Foundation Pit*, *Soul*, *Kolyma Tales*, and *Life and Fate*. Described *The Gulag Archipelago* as literary historical investigation rather than a statistical census.
- Sources include the Solzhenitsyn Center, Nobel Prize, Library of Congress, De Gruyter, Poetry Foundation, Northwestern University Press, Project Gutenberg, Shalamov.ru, New York Review of Books, Cambridge University Press, and *The New Yorker*.

### Batch 7 — Molière, Voltaire, Stendhal, Balzac, and Hugo

- Replaced generic descriptions and themes for eleven plays and novels, including *Tartuffe*, *Candide*, *The Red and the Black*, *Père Goriot*, *Les Misérables*, and *The Hunchback of Notre-Dame*.
- Added five researched author profiles emphasizing Molière’s actor-led company and the restrictions on *Tartuffe*, Voltaire’s exile and Ferney years, Stendhal’s psychological realism, Balzac’s linked *Comédie humaine*, and Hugo’s political exile.
- Added verified, translator-attributed quotations for *Tartuffe* (Curtis Hidden Page) and *The Hunchback of Notre-Dame* (Isabel F. Hapgood); preserved the already sourced opening quotation for *Les Misérables*. Other quotations remain pending edition-specific checks.
- Distinguished *Notre-Dame de Paris* from its common English retitling, treated explanations of *The Red and the Black* title as debated, and avoided repeating the myth that Molière died onstage.
- Sources include Château de Versailles, Théâtre Molière Sorbonne, Stanford Encyclopedia of Philosophy, Voltaire Foundation, Cambridge University Press, Sorbonne Université, Larousse, Académie française, State Library Victoria, and Project Gutenberg.

### Batch 8 — Flaubert, Zola, Proust, Camus, and Sartre

- Replaced generic descriptions and themes for ten novels, including *Madame Bovary*, *Sentimental Education*, *Germinal*, *Nana*, *Thérèse Raquin*, *In Search of Lost Time*, *The Plague*, *The Fall*, *Nausea*, and *The Roads to Freedom*.
- Added four supplemental author profiles and refreshed catalog-facing biographies for all five authors, with attention to Flaubert’s trial, Zola’s naturalism and Dreyfus advocacy, Proust’s posthumously completed sequence, Camus’s Algerian and Resistance contexts, and Sartre’s wartime history and declined Nobel.
- Added source-checked quotations from Eleanor Marx-Aveling’s *Madame Bovary*, C. K. Scott Moncrieff’s *Swann’s Way*, and Stuart Gilbert’s *The Plague*. Edition-specific quotations remain pending for the other works.
- Treated *The Plague*’s allegory alongside its Algerian colonial setting, marked the symbolism of *The Red and the Black* as debated, and distinguished factual biographical context from simplified author-as-narrator readings.
- Sources include Britannica, Yale Modernism Lab, Cambridge and Oxford University Press scholarship, the Émile Zola Society, the University of Illinois, BnF, the Internet and Stanford Encyclopedias of Philosophy, Larousse, Nobel Prize, Penguin Random House, and Project Gutenberg.

### Batch 9 — Beauvoir, Gide, Yourcenar, Duras, and Perec

- Replaced generic descriptions and themes for nine works: *The Mandarins*, *The Second Sex*, *The Immoralist*, *The Counterfeiters*, *Memoirs of Hadrian*, *The Lover*, *The Ravishing of Lol Stein*, *Life: A User’s Manual*, and *W or the Memory of Childhood*.
- Added five author profiles covering feminist and existentialist thought, Gide’s literary editing and modernism, Yourcenar’s historical reconstruction, Duras’s colonial Indochina and cross-media practice, and Perec’s Oulipo structures and family history in the Holocaust.
- No new quotations were added: English versions are translation-sensitive, and this batch had no selected editions in the catalog that could be reliably matched to brief quotations. Existing verified quotes elsewhere remain unchanged.
- Clarified that *Memoirs of Hadrian* is a historical novel rather than a recovered memoir; treated *The Lover* as shaped autobiographical fiction; and described Perec’s alternating memoir and fiction without collapsing the two strands into a linear account.
- Sources include the Library of Congress, Stanford Encyclopedia of Philosophy, Académie française, JSTOR, New York Review Books, BnF, Statens Museum for Kunst, Penguin, and specialist Perec scholarship.

### Batch 10 — Modiano, Ernaux, Chaucer, Shakespeare, and Milton

- Replaced reusable descriptions with spoiler-free, work-specific synopses and context for Modiano's *Missing Person* and *Dora Bruder*, Ernaux's *The Years* and *A Man's Place*, Chaucer's *The Canterbury Tales*, four Shakespeare plays, and Milton's *Paradise Lost*.
- Added sourced author profiles connecting Modiano's occupation-era memory and Nobel recognition, Ernaux's class-conscious autobiographical writing, Chaucer's public service and unfinished frame, Shakespeare's theatrical career and limits of the biographical record, and Milton's political writing and blindness.
- Added text-checked quotations for *The Canterbury Tales* in Middle English, the four Shakespeare plays from Folger texts, and *Paradise Lost* in the original English. Left quotations absent for works where translation or edition attribution was not verified.
- Treated *Dora Bruder* as an investigation grounded in archival records and distinguished established biographical facts from the gaps that remain in the record.
- Sources include Nobel Prize, Bibliothèque nationale de France, UC Press, British Library, Chaucer Heritage Trust, Folger Shakespeare Library, Oxford Dictionary of National Biography, Westminster Abbey, and Poetry Foundation.

### Batch 11 — Vallejo, Ribeyro, Neruda, and Mistral

- Replaced generic descriptions for *Trilce*, *The Black Heralds*, *The Word of the Mute*, *Twenty Love Poems and a Song of Despair*, *Canto General*, *Desolation*, and *Tala* with work-specific, spoiler-free summaries.
- Added source-linked context about the experimental language of *Trilce*, the variable contents of Ribeyro’s collected stories, the Machu Picchu sequence and publication circumstances of *Canto General*, Mistral’s debut anthology, and the varied structure and charitable purpose of *Tala*.
- Added a verified original-Spanish quotation from *Canto General*, identified by section and poem. Existing quotations for *The Black Heralds* and *Twenty Love Poems* were retained; no translation-dependent line was added without a named edition.
- Sources include Harvard’s Observatory of the Spanish Language and Hispanic Cultures, Poetry Foundation, Seix Barral/Planeta, University of California Press, Columbia University Press, and Chile’s National Library and University of Chile.

### Batch 12 — Bolaño, Donoso, Bombal, Onetti, Benedetti, and Hernández

- Replaced generic descriptions for *By Night in Chile*, *The Obscene Bird of Night*, *The Last Fog*, *The Shipyard*, *A Brief Life*, *The Truce*, and *The Flooded House*. Refined the already specific descriptions for *2666* and *The Savage Detectives* with source-backed detail.
- Added context on the five-part structure and border setting of *2666*, the revised Megan McDowell translation of Donoso, Bombal’s authorial English reworking *House of Mist*, the Santa María cycle, the named Harry Morales translation of *The Truce*, and the publication history and dreamlike narrator of Hernández’s title story.
- Added source-checked quotations from Natasha Wimmer’s *The Savage Detectives* excerpt and the original Spanish opening of “La casa inundada.” Marked other missing quotations as pending where a named English edition was not verified.
- Sources include Farrar, Straus and Giroux, New Directions, Memoria Chilena, Ediciones Cátedra, Agencia Literaria Carmen Balcells, Penguin Classics, and Instituto Cervantes.

### Batch 13 — Roa Bastos, Asturias, Monterroso, González León, Arguedas, and Sáenz

- Replaced generic descriptions for *I, the Supreme*, *Son of Man*, *Men of Maize*, *The President*, *Complete Works and Other Stories*, *País portátil*, *Raza de bronce*, and *Felipe Delgado*.
- Added historical and formal context: Roa Bastos’s fictional manuscript and dialogue, the linked fragments of *Son of Man*, Asturias’s Maya-centered ecological critique and indirect dictator portrait, Monterroso’s two combined collections, the three narrative planes of *País portátil*, and the period-specific racial language of *Raza de bronce*.
- Added a verified original-Spanish opening line from *Raza de bronce*. Other quotation gaps remain marked pending a checked edition and translator.
- Sources include Penguin Random House, the Los Angeles Times, University of Texas Press, Biblioteca Virtual Miguel de Cervantes, Universidad de Chile, and Bolivia’s Ministry of Education.

### Batch 14 — Defoe, Austen, Dickens, and Hardy

- Replaced generic descriptions for *Robinson Crusoe*, *Emma*, *David Copperfield*, *Tess of the d’Urbervilles*, and *Jude the Obscure* with specific, spoiler-free summaries and source-linked title context.
- Added researched profiles for Daniel Defoe and Thomas Hardy, covering Defoe’s journalism and political prosecution, Hardy’s Dorset origins and architectural training, and the controversy that ended Hardy’s novel-writing career.
- Verified short quotations against the original English texts: Crusoe’s opening identity, Austen’s Chapter 1 opening phrase, David’s first-person opening, Hardy’s disputed *Tess* subtitle, and the opening sentence of *Jude*.
- Sources include the Library of Congress, Project Gutenberg, Jane Austen’s House, Cambridge University Press, National Portrait Gallery, Oxford scholarship, and King’s College London.

### Batch 15 — Woolf, Lawrence, Forster, Orwell, and Murdoch

- Replaced generic descriptions for three Virginia Woolf novels, two D. H. Lawrence novels, two E. M. Forster novels, two George Orwell books, and Iris Murdoch’s *The Sea, the Sea* with specific, spoiler-free summaries.
- Added sourced context on Woolf’s remembered lighthouse visits and modernist form; Lawrence’s mining setting and censorship history; Forster’s class themes and colonial setting; Orwell’s political allegory and publication history; and Murdoch’s memoir structure and Booker recognition.
- Verified short original-English quotations for all ten titles against Project Gutenberg texts, Cambridge/Lehigh editions, Orwell-related sources, or the Lovereading opening extract. Each quote identifies its speaker or location.
- Added researched profiles for Woolf, Lawrence, Forster, Orwell, and Murdoch, with careful distinctions between documented biography, fiction, and retrospective interpretation.
- Sources include the Virginia Woolf Society, National Trust, University of Nottingham, Project Gutenberg, Cambridge University Press, Lehigh University, South Asian Britain, the Orwell Foundation, Somerville College Oxford, and the Booker Prizes.

### Batch 16 — Burgess, Ballard, and Mantel

- Replaced generic descriptions for *A Clockwork Orange*, *The Drowned World*, *Crash*, *Wolf Hall*, and *Bring Up the Bodies* with spoiler-free summaries and work-specific context.
- Added sourced quotations for four books; kept *The Drowned World* quotation marked pending because the available excerpt sources did not support a sufficiently checked quotation.
- Added researched profiles for Anthony Burgess, J. G. Ballard, and Hilary Mantel. Treated Burgess’s title etymology as his reported but unverified account, and distinguished Ballard’s fiction from the biographical basis of *Empire of the Sun*.
- Sources include the International Anthony Burgess Foundation, Oxford Dictionary of National Biography, Encyclopedia of Science Fiction, British Library, Royal Society of Literature, Macmillan, and the Booker Prizes.

### Batch 17 — Burns, Scott, Stevenson, and Hogg

- Replaced generic descriptions for *Ivanhoe*, *Treasure Island*, *Strange Case of Dr Jekyll and Mr Hyde*, and *The Private Memoirs and Confessions of a Justified Sinner*. Clarified that contents of *Selected Poems* vary by edition.
- Added verified quotations from Project Gutenberg for the four novels and marked the Burns selection’s quotation pending until a specific edition is known.
- Added researched profiles for Burns, Scott, Stevenson, and Hogg, covering Scots language and song, Scott’s historical fiction and debt, Stevenson’s range and Samoan years, and Hogg’s shepherding, oral tradition, and experimental fiction.
- Sources include the National Museums Scotland, National Library of Scotland, Poetry Foundation, Oxford Dictionary of National Biography, University of Stirling’s James Hogg Society, Robert Louis Stevenson Museum, and Project Gutenberg.

### Batch 18 — Spark and Kelman

- Replaced generic descriptions for *The Prime of Miss Jean Brodie* and *How Late It Was, How Late* with work-specific, spoiler-free summaries.
- Added verified opening quotations with narrative attribution and source-backed context about Spark’s model question and Kelman’s Booker-era language debate.
- Added profiles for Muriel Spark and James Kelman, covering Spark’s editorial work, wartime service, conversion, and literary style, and Kelman’s working life, Glasgow voice, and influence on debates about class and literary language.
- Sources include the National Library of Scotland, Poetry Foundation, Booker Prizes, Pan Macmillan, Birlinn/Polygon, Penguin, and The Independent.

### Batch 19 — Swift, Wilde, and Joyce

- Replaced generic descriptions for *Gulliver’s Travels*, *The Picture of Dorian Gray*, *Ulysses*, *Dubliners*, *A Portrait of the Artist as a Young Man*, and *Finnegans Wake*; refined the description and added a quotation for *The Importance of Being Earnest*.
- Added six verified short quotations from Project Gutenberg for the public-domain texts. Kept *Finnegans Wake* marked quote-pending because a short fragment needs a specific checked edition and sufficient surrounding context.
- Added profiles for Swift, Wilde, and Joyce, with sourced accounts of Swift’s Irish political writing, Wilde’s trial and exile, and Joyce’s European life and Dublin-centered fiction.
- Distinguished the 1890 magazine and 1891 book versions of *Dorian Gray*, identified Homeric parallels in *Ulysses* as structural rather than literal, and labeled *A Portrait* as fiction rather than transparent memoir.
- Sources include the Oxford Dictionary of National Biography, Dictionary of Irish Biography, British Library, Trinity College Dublin, The National Archives, Project Gutenberg, University of Oxford, James Joyce Centre, and Cambridge University Press.

### Batch 20 — Yeats, Beckett, O’Brien, Banville, and Heaney

- Replaced generic descriptions for *The Tower*, *Selected Poems*, *Waiting for Godot*, *Molloy*, *The Unnamable*, *At Swim-Two-Birds*, *The Sea*, *Death of a Naturalist*, *North*, and *The Country Girls* with spoiler-free, work-specific summaries.
- Added seven sourced quotations and kept *Selected Poems*, *The Unnamable*, and *The Country Girls* quote-pending because the edition or exact text could not be verified reliably for these catalog records.
- Added researched profiles for W. B. Yeats, Samuel Beckett, Flann O’Brien, John Banville, Seamus Heaney, and Edna O’Brien. Identified Beckett’s self-rewriting between French and English, distinguished O’Nolan’s pen names, and marked the disputed story of public book burnings as unverified.
- Sources include Yeats.ie, the Dictionary of Irish Biography, Trinity College Dublin, the Harry Ransom Center, the Booker Prizes, Poetry Foundation, RTÉ Archives, University College Dublin, and the Academy of American Poets.

### Batch 21 — Brontë, Eliot, and Tolkien

- Refined the specific descriptions for *Jane Eyre*, *Middlemarch*, and *The Lord of the Rings*; preserved the two existing public-domain quotations and left Tolkien’s quote field pending a check against a named edition.
- Added sourced title and publication context, including Brontë’s Currer Bell byline, Eliot’s community-scale novel form, and Tolkien’s twelve-year writing history and three-volume publication.
- Added researched profiles for Charlotte Brontë, George Eliot, and J. R. R. Tolkien, covering their working lives, literary settings, pseudonyms, relationships, and influence.
- Sources include the Academy of American Poets, Oxford Dictionary of National Biography, Stanford Encyclopedia of Philosophy, National Portrait Gallery, and Tolkien Estate.

### Batch 22 — Goethe, Schiller, and Thomas Mann

- Replaced generic descriptions for Goethe’s *Faust* and *The Sorrows of Young Werther*, Schiller’s *William Tell*, and Mann’s *Buddenbrooks* and *Death in Venice*; refined the existing description for *The Magic Mountain*.
- Added six short, source-checked quotations, labeling translated passages with the translator and keeping German originals in German. Added publication and title context, including *Faust*’s two-part composition, *Werther*’s fictional form, and the legendary status of Tell.
- Added researched author profiles for Goethe, Schiller, and Thomas Mann, including Goethe’s public and scientific work, Schiller’s Jena professorship and flight from Württemberg, and Mann’s exile and anti-Nazi public voice.
- Sources include Klassik Stiftung Weimar, Deutsche Biographie, Stanford Encyclopedia of Philosophy, Goethe University Frankfurt, Project Gutenberg and its German edition, Davos Tourism, the American National Biography, ETH Zurich’s Thomas Mann Archive, and the United States Holocaust Memorial Museum.

### Batch 23 — Hermann Hesse, Günter Grass, and Heinrich Böll

- Replaced generic descriptions for Hesse’s *Steppenwolf*, *Siddhartha*, and *The Glass Bead Game*, Grass’s *The Tin Drum*, and Böll’s *The Lost Honour of Katharina Blum* with spoiler-free, work-specific summaries.
- Added three checked opening quotations: two translated excerpts identify their translators, and Grass’s stays in the original German. Left quotations pending for *The Glass Bead Game* and *Katharina Blum* until a matching edition or translation can be established.
- Added sourced profiles for Hesse, Grass, and Böll, including Hesse’s Swiss years and Nobel recognition, Grass’s visual-art practice and disclosed Waffen-SS service, and Böll’s postwar writing and public engagement.
- Sources include the Swiss National Library, Project Gutenberg, Günter Grass-Haus, the Booker Prizes, Kiepenheuer & Witsch, LeMO, and the Heinrich Böll Foundation.

### Batch 24 — W. G. Sebald and Alfred Döblin

- Replaced generic descriptions for Sebald’s *Austerlitz* and *The Rings of Saturn* and Döblin’s *Berlin Alexanderplatz* with spoiler-free summaries focused on memory, place, and the novel’s distinct forms.
- Added sourced publication, subtitle, and translation context. Left all three quotation fields pending because the catalog does not specify an edition or translation for these German works.
- Added profiles for Sebald and Döblin, covering Sebald’s teaching and translation-center work, and Döblin’s medical career, modernist montage, and exile.
- Sources include Penguin, Cambridge University Press, the University of Washington, Deutsche Biographie, and the German Historical Museum.

### Batch 25 — Christa Wolf, Robert Musil, and Stefan Zweig

- Replaced generic descriptions for Wolf’s *Cassandra*, Musil’s *The Man Without Qualities*, and Zweig’s *Beware of Pity* and *The World of Yesterday*.
- Added one checked quotation from Zweig’s memoir in the original German. Left translation-dependent quotes pending for the other works until a catalog edition can be matched.
- Added profiles for Wolf, Musil, and Zweig, including the complicated public record around Wolf’s Stasi file, Musil’s engineering career and Swiss exile, and Zweig’s antisemitic harassment and exile.
- Sources include Farrar, Straus and Giroux, Pan Macmillan, New York Review Books, Projekt Gutenberg, the German Historical Museum, the Austrian National Library, the University of Graz, and the City of Salzburg.

### Batch 26 — Joseph Roth, Ingeborg Bachmann, Thomas Bernhard, and Elfriede Jelinek

- Replaced generic descriptions for Roth’s *The Radetzky March*, Bachmann’s *Malina*, Bernhard’s *Correction* and *Extinction*, and Jelinek’s *The Piano Teacher*.
- Added sourced publication, title, and form context for the family saga, Bachmann’s *Todesarten* project, Bernhard’s circling manuscripts and final novel, and Jelinek’s musical training. Left translations pending where the catalog edition is unknown.
- Added four researched author profiles covering Roth’s journalism and exile, Bachmann’s range across forms, Bernhard’s music studies and contested estate instructions, and Jelinek’s music training and Nobel recognition.
- Sources include the Posen Library, Suhrkamp, the Thomas Bernhard Archive, Austrian National Library, Rowohlt, and the Austrian Foreign Ministry.

### Batch 27 — Dante, Boccaccio, Machiavelli, and Manzoni

- Replaced generic descriptions for *The Divine Comedy*, *The Decameron*, *The Prince*, and *The Betrothed* with work-specific summaries and historical context.
- Added three checked quotations, using the Italian original for Dante and Boccaccio and identifying W. K. Marriott as the translator for the excerpt from *The Prince*. Left *The Betrothed* quotation pending until an edition can be matched.
- Added profiles for Dante, Boccaccio, Machiavelli, and Manzoni, covering Dante’s exile and vernacular choice, Boccaccio’s banking and court experience, Machiavelli’s public service and imprisonment, and Manzoni’s repeated linguistic revisions.
- Sources include the Princeton Dante Project, Academy of American Poets, Brown University’s Decameron Web, University of Toronto, Internet Encyclopedia of Philosophy, Project Gutenberg, Casa Manzoni, Penguin Random House, and the Italian Senate.

### Batch 28 — Italo Svevo and Italo Calvino

- Replaced generic descriptions for *Zeno’s Conscience*, *Invisible Cities*, *If on a winter’s night a traveler*, and *Cosmicomics* with spoiler-free, work-specific summaries.
- Added sourced notes on Zeno’s psychoanalytic memoir frame, the Marco Polo/Kublai Khan frame and city groupings, Calvino’s interrupted novel openings, and the original *Cosmicomics* collection.
- Added profiles covering Svevo’s long publishing pause and Joyce’s role in his recognition, and Calvino’s Resistance experience, Einaudi career, and movement between realism, fable, and formal experiment.
- Kept all four quotations pending because the catalog does not identify an edition or translation.
- Sources include Loescher, Penguin, Treccani, and Penguin Random House.

### Batch 29 — Umberto Eco and Primo Levi

- Replaced generic descriptions for *Foucault’s Pendulum*, *If This Is a Man*, and *The Periodic Table*; added sourced context for the existing *Name of the Rose* summary.
- Added profiles covering Eco’s work in semiotics, medieval studies, publishing, and fiction, and Levi’s chemistry career, Auschwitz testimony, and literary use of scientific ideas.
- Kept quotations pending until the catalog identifies an edition and translator.
- Sources include the University of Bologna, Collège de France, the International Primo Levi Studies Center, and Penguin.

### Batch 30 — Georges Perec, Elsa Morante, and Natalia Ginzburg

- Replaced generic descriptions for *Life: A User’s Manual*, *History: A Novel*, and *Family Lexicon* with work-specific summaries and sourced context on their structure, historical setting, and title/translation context.
- Added profiles covering Perec’s Oulipo practice and family losses, Morante’s literary and public work, and Ginzburg’s Einaudi career, anti-Fascist family history, and spare prose.
- Kept quotations pending where the catalog does not identify an edition or translator.
- Sources include the Bibliothèque nationale de France, Treccani, the Italian Ministry of Culture, New York Review Books, and the Italian Senate.

### Batch 31 — Benito Pérez Galdós and Miguel de Unamuno

- Replaced generic descriptions for *Fortunata and Jacinta*, *Mist*, and *Abel Sánchez* with spoiler-free, work-specific summaries; added publication and literary context.
- Added researched profiles for Galdós and Unamuno, including Galdós’s urban realism and Unamuno’s university career, exile, and experimental “nivola.”
- Kept quotations pending until an edition or translation is identified.
- Sources include Castalia, Alba Editorial, Biblioteca Virtual Miguel de Cervantes, Instituto Cervantes, and University of Salamanca resources.

### Batch 32 — Camilo José Cela, Javier Marías, and Juan Goytisolo

- Replaced generic descriptions for *The Family of Pascual Duarte*, *A Heart So White*, *Your Face Tomorrow*, and *Count Julian* with work-specific summaries and sourced context.
- Added profiles covering Cela’s Nobel-recognized prose and editorial work, Marías’s translation and academic career, and Goytisolo’s exile and formally experimental trilogy.
- Kept quotations pending because the catalog does not identify a particular translation or edition for these works.
- Sources include Nobel Prize Books, the Fundación Camilo José Cela, New Directions, the Spanish Ministry of Culture, the International Dublin Literary Award, and Agencia Literaria Carmen Balcells.

### Batch 33 — Eça de Queirós, Fernando Pessoa, José Saramago, and António Lobo Antunes

- Replaced generic descriptions for *The Maias*, *The Book of Disquiet*, *The Gospel According to Jesus Christ*, *Baltasar and Blimunda*, and *The Land at the End of the World*.
- Added sourced context on the novel’s social satire, Pessoa’s posthumous fragment collection and its editorial variation, the controversy around Saramago’s novel, the Mafra/flying-machine frame, and Lobo Antunes’s Angola-war setting.
- Added four profiles covering Eça’s diplomatic service and realism, Pessoa’s heteronyms, Saramago’s Nobel and exile, and Lobo Antunes’s psychiatry, military service, and literary form.
- Kept quotations pending where the catalog lacks a named edition and translator.
- Sources include RTP, the José Saramago Foundation, Casa Fernando Pessoa, the Portuguese National Pantheon, W. W. Norton, and Portuguese cultural institutions.

### Batch 34 — Adam Mickiewicz, Bruno Schulz, Witold Gombrowicz, and Czesław Miłosz

- Replaced generic descriptions for *Pan Tadeusz*, *The Street of Crocodiles*, *Ferdydurke*, and *The Captive Mind* with work-specific summaries and sourced context.
- Added profiles covering Mickiewicz’s exile and national-epic poem, Schulz’s art and Holocaust murder, Gombrowicz’s Argentine exile and formal rebellion, and Miłosz’s exile, Nobel recognition, and witness to totalitarianism.
- Kept quotations pending where translation editions are not identified; the translation-specific contexts are documented in notes.
- Sources include Simon & Schuster, Columbia University, Penguin Random House, the Gombrowicz Museum, the Institute of War Losses, Poetry Foundation, and the European Parliament.

### Batch 35 — Stanisław Lem and Olga Tokarczuk

- Replaced generic descriptions for *Solaris*, *Flights*, and *The Books of Jacob* with sourced summaries and translation context.
- Added profiles covering Lem’s medical training and philosophical science fiction, and Tokarczuk’s psychology background, fragmented narrative forms, major prizes, and Nobel recognition.
- Kept quotations pending while noting translation variation, especially the indirect first English translation of *Solaris*.
- Sources include the official Stanisław Lem and Olga Tokarczuk sites, The Booker Prizes, and Nobel Prize materials.

### Batch 36 — Karel Čapek, Milan Kundera, Bohumil Hrabal, and Jaroslav Hašek

- Replaced generic descriptions for *War with the Newts*, *The Unbearable Lightness of Being*, *The Book of Laughter and Forgetting*, *I Served the King of England*, and *The Good Soldier Švejk*.
- Added sourced context on Čapek’s anti-utopian satire, Kundera’s two books and exile, Hrabal’s censored publication history, and Hašek’s unfinished antiwar novel.
- Added profiles covering the Czech writers’ historical contexts and literary forms.
- Kept quotations pending while noting editions and known translations where available.
- Sources include Karel Čapek’s official site, the Bibliothèque nationale de France, New Directions, Penguin Random House, and First World War scholarly reference material.

### Batch 37 — Henrik Ibsen, Knut Hamsun, Sigrid Undset, and Jon Fosse

- Replaced generic descriptions for *Peer Gynt*, *Hunger*, *Growth of the Soil*, *Kristin Lavransdatter*, *Septology*, and *A New Name*.
- Added sourced context on Ibsen’s dramatic poem and folk material, Hamsun’s modernist breakthrough and Nobel-recognized rural epic, Undset’s trilogy and distinct English translations, and Fosse’s seven-part cycle and its concluding volume.
- Added four profiles covering Ibsen’s years abroad and transformation of modern drama, Hamsun’s literary importance alongside his documented support for the Nazi occupation, Undset’s working life, Catholic conversion and wartime exile, and Fosse’s Nynorsk writing and formal style.
- Kept quotations pending because the catalog does not specify the English edition or translation; noted translators for the cited publisher editions.
- Sources include the National Library of Norway, Penguin Random House, Store norske leksikon, the Nobel Prize, the National Book Foundation, NORLA, and Bjerkebæk.

### Batch 38 — August Strindberg, Selma Lagerlöf, Pär Lagerkvist, and Astrid Lindgren

- Replaced generic descriptions for *Miss Julie*, *The Red Room*, *Gösta Berling’s Saga*, *The Dwarf*, and *Pippi Longstocking*.
- Added sourced context on Strindberg’s naturalist tragedy and breakthrough novel, Lagerlöf’s regional legends and debut, Lagerkvist’s Renaissance diary novel, and Lindgren’s naming and publication history for Pippi.
- Added profiles covering Strindberg’s work across journalism, fiction, and theatre; Lagerlöf’s teaching career and literary firsts; Lagerkvist’s modernist ideas and Nobel recognition; and Lindgren’s editorial career and advocacy.
- Kept quotations pending because the catalog does not identify the relevant translation, and noted translation variation for these Swedish works.
- Sources include The Fifth Desk, Norvik Press, Svenska Akademien, Store norske leksikon, Bonnierförlagen, the Pär Lagerkvist Estate, and Astrid Lindgren’s official site.

### Batch 39 — Tomas Tranströmer, Hans Christian Andersen, Søren Kierkegaard, and Henrik Pontoppidan

- Replaced generic descriptions for *Selected Poems*, *Fairy Tales*, *Either/Or*, and *Lucky Per*.
- Marked anthology and translation ambiguity directly for the two “Selected Poems/Fairy Tales” entries, whose titles do not identify a fixed table of contents or translator.
- Added profiles covering Tranströmer’s psychology work and poetry after his stroke, Andersen’s early theatre ambitions and literary tales, Kierkegaard’s pseudonymous form and the limits of claims about his broken engagement, and Pontoppidan’s abandoned engineering studies and social realism.
- Kept quotations pending where a named edition, anthology, or translator could not be matched to the catalog entry.
- Sources include New Directions, Poetry Foundation, the Royal Danish Library, Penguin Random House, Princeton University Press, Stanford Encyclopedia of Philosophy, Technical University of Denmark, and the Henrik Pontoppidan Society.

### Batch 40 — Homer, Sophocles, Euripides, and Plato

- Replaced generic descriptions for *The Iliad*, *The Odyssey*, *Oedipus Rex*, *Antigone*, *Medea*, *The Bacchae*, and *The Republic*.
- Added title and literary context, including the oral-epic tradition, the distinct focus of each Homeric epic, the limits of treating the Theban plays as a trilogy, Dionysus’ central role in *The Bacchae*, and the meaning of Plato’s original title *Politeia*.
- Added profiles that state the uncertainty around Homer’s identity and Euripides’ early biography, and cover the surviving bodies of work and literary significance of the three tragedians and Plato.
- Preserved the sourced Emily Wilson opening line for *The Odyssey*; left quotations pending for the other works because their English editions or translators are not identified.
- Sources include Oxford Academic, Harvard’s Center for Hellenic Studies, Cambridge University Press, Oxford Bibliographies, University College London, Stanford Encyclopedia of Philosophy, and Princeton University.

### Batch 41 — Nikos Kazantzakis and C. P. Cavafy

- Replaced generic descriptions for *Zorba the Greek*, *The Last Temptation of Christ*, and Cavafy’s edition-dependent *Collected Poems*.
- Added the distinction between the historical acquaintance Giorgis Zorbas and the fictional Alexis, the novel’s title and translation history, and Cavafy’s self-managed archive of canonical, repudiated, hidden, and unfinished poems.
- Added profiles for Kazantzakis and Cavafy, including Cretan history and Kazantzakis’s controversial spiritual fiction, and Cavafy’s Alexandrian life, government service, editorial practice, and posthumous international reception.
- Left quotations pending because no English edition or selection was identified for these catalog entries.
- Sources include the Historical Museum of Crete, Kazantzakis Publications, the Simon & Schuster edition of *Zorba the Greek*, the Onassis Cavafy Archive, the Onassis Foundation, and the Academy of American Poets.

### Batch 42 — Hungarian writers

- Replaced generic descriptions for *Fatelessness*, *Embers*, *Satantango*, *The Melancholy of Resistance*, and *The Door*.
- Added sourced context on Kertész’s novel and its variant English titles, Márai’s exile and the late rediscovery of *Embers*, Krasznahorkai’s circular tango structure and film collaborations, and the Hungarian publication and Len Rix translation of Szabó’s *The Door*.
- Added profiles for Imre Kertész, Sándor Márai, László Krasznahorkai, and Magda Szabó, including Kertész’s Holocaust survival and Nobel recognition, Márai’s exile, Krasznahorkai’s 2025 Nobel Prize, and Szabó’s politically interrupted career.
- Left quotations pending where the catalog lacks an identified edition; all existing quote records were preserved.
- Sources include the Nobel Prize, Buchenwald Memorial, Hungarian Digital Literature Academy, the Poetry Foundation, Petőfi Literary Museum, New York Review Books, and PEN America.

### Batch 43 — Romanian and Balkan writers

- Replaced generic descriptions for *The Forbidden Forest*, *Rhinoceros*, *The Hunger Angel*, *The Bridge on the Drina*, *A Tomb for Boris Davidovich*, and *Death and the Dervish*.
- Added title and publication context, including Eliade’s French and Romanian titles, the contested English title history, the postwar deportations behind Müller’s novel, Andrić’s bridge-centered historical form, Kiš’s linked stories and documented publication controversy, and the English translation of Selimović’s novel.
- Added researched profiles for Mircea Eliade, Eugène Ionesco, Herta Müller, Ivo Andrić, Danilo Kiš, and Meša Selimović. Eliade’s support for Romanian far-right nationalism and the continuing debate around his legacy are stated alongside his scholarly influence.
- Left quotations pending until edition and translator are confirmed; no quote was supplied from memory.
- Sources include University of Chicago Library, American National Biography, Académie française, American Repertory Theater, Nobel Prize, Macmillan, Ivo Andrić Foundation, Jewish Museum of Serbia, Northwestern University Press, and Hrvatska enciklopedija.

### Batch 44 — Classical and early modern Japanese writers

- Replaced generic descriptions for *The Pillow Book*, *The Narrow Road to the Deep North*, Sōseki’s *Kokoro*, *I Am a Cat*, and *Sanshirō*, and Akutagawa’s *Rashōmon and Other Stories* and *Kappa*.
- Added edition and title context for the Heian collection and its variable section arrangements, Bashō’s revised literary travelogue and variant English titles, Sōseki’s layered title *Kokoro*, the edition-dependent Akutagawa collection, and *Kappa*’s folklore and satire.
- Added profiles for Sei Shōnagon, Matsuo Bashō, Natsume Sōseki, and Ryūnosuke Akutagawa, covering literary form, court or historical contexts, life events, and influence.
- Left translation-dependent quotations pending until the catalog identifies an edition; retained any existing sourced quotation records.
- Sources include Cambridge University Press, Japan Search and National Diet Library, Academy of American Poets, Natsume Sōseki Memorial Museum, W. W. Norton, Tuttle, and New Directions.

### Batch 45 — Modern Japanese writers: Tanizaki, Kawabata, and Mishima

- Replaced generic descriptions for *The Makioka Sisters*, *In Praise of Shadows*, Kawabata’s *Snow Country*, *The Sound of the Mountain*, and *The Old Capital*, and Mishima’s *The Sea of Fertility*, *Confessions of a Mask*, and *The Temple of the Golden Pavilion*.
- Added publication and title context, including the stopped wartime serialization of *The Makioka Sisters*, the edition-specific translation history for Kawabata and Mishima, the linked tetralogy structure of *The Sea of Fertility*, and the real event behind *The Temple of the Golden Pavilion*.
- Added profiles for Jun’ichirō Tanizaki, Yasunari Kawabata, and Yukio Mishima. Mishima’s nationalist activism and failed 1970 coup appeal are documented directly alongside his literary legacy.
- Left translated quotations pending until a catalog edition can be identified; existing sourced quotation records were retained.
- Sources include National Diet Library of Japan, Penguin Random House, Tuttle, New Directions, the Nobel Prize, Ibaraki City, and the Japan Foundation.

### Batch 46 — Postwar Japanese writers: Dazai, Abe, Ōe, and Endō

- Replaced generic descriptions for *No Longer Human*, *The Setting Sun*, *The Woman in the Dunes*, *The Face of Another*, *A Personal Matter*, *The Silent Cry*, *Silence*, and *The Samurai*.
- Added title and publication context, distinguishing Dazai’s fictional narrators from autobiography, Abe’s speculative plots from documentary cases, Ōe’s fictional transformation of family experience, and Endō’s historical fiction from a single missionary’s biography.
- Added profiles for Osamu Dazai, Kōbō Abe, Kenzaburō Ōe, and Shūsaku Endō, covering their literary careers, formative life events, cultural and political contexts, and influence.
- Left quotations pending until edition and translator are established; existing quote records were preserved.
- Sources include New Directions, Penguin Random House, Grove Atlantic, Serpent’s Tail, Pushkin Press, the Japan Tourism Agency, the Nobel Prize, and the Associated Press.

### Batch 47 — Contemporary Japanese writers: Murakami and Ogawa

- Replaced generic descriptions for Murakami’s *The Wind-Up Bird Chronicle* and *Kafka on the Shore*, and Ogawa’s *The Memory Police* and *The Housekeeper and the Professor*.
- Added original-title and publication context, translation information, and award details. The English title of Ogawa’s professor novel is distinguished from a more literal rendering of its Japanese title.
- Added researched profiles for Murakami and Ogawa, including early careers, literary features, and documented international recognition.
- Added a short quotation from Macmillan’s Stephen Snyder translation excerpt; left other quotations pending until a catalog edition can be verified.
- Sources include Penguin Random House, Wake County Public Libraries, the International Booker Prize, the National Book Foundation, Macmillan, PEN America, the Japan Foundation, and the Princess of Asturias Foundation.

### Batch 48 — Classical Chinese fiction and Lu Xun

- Replaced generic descriptions for *Dream of the Red Chamber*, *Romance of the Three Kingdoms*, *Journey to the West*, *Water Margin*, and *The True Story of Ah Q*.
- Added context on the Stone/Red Chamber title history, fiction versus history in the Three Kingdoms and Xuanzang narratives, the layered authorship and title history of *Water Margin*, and the newspaper serialization and satire of Ah Q.
- Added profiles for Cao Xueqin, Luo Guanzhong, Wu Cheng’en, Shi Nai’an, and Lu Xun. Sparse or disputed classical author biographies are explicitly described as uncertain rather than filled with folklore.
- Left quotations pending where editions, recensions, or translators could not be identified.
- Sources include the National Palace Museum, National Library Board Singapore, University of California Press, Columbia University, Library of Congress, Brandeis University, and Raven Press.

### Batch 49 — Modern Chinese novels: Lao She, Ba Jin, and Shen Congwen

- Replaced generic descriptions for *Rickshaw Boy*, *Family*, and *Border Town*.
- Recorded the multiple English titles and versions of *Rickshaw Boy*, the serial and book publication history of *Family*, and the multiple English titles and translations of *Border Town*.
- Added profiles for Lao She, Ba Jin, and Shen Congwen, covering regional voice, life and career milestones, literary influence, and documented work after 1949. Uncertain circumstances around Lao She’s death are not presented as settled.
- Left translated quotations pending until the relevant catalog edition is known.
- Sources include Chinese University of Hong Kong Press, Ohio State University’s MCLC Resource Center, Oxford Research Encyclopedia, Hong Kong Baptist University, English Heritage, and comparative translation scholarship.

### Batch 50 — Modern Chinese fiction: Mo Yan, Yu Hua, and Eileen Chang

- Replaced generic descriptions for Mo Yan’s *Red Sorghum* and *Life and Death Are Wearing Me Out*, Yu Hua’s *To Live* and *Brothers*, and Eileen Chang’s *Love in a Fallen City* and *Lust, Caution*.
- Added context on the story collections and historical settings, identified English translators where verified, and distinguished Chang’s novella from its later film adaptation and edition-level packaging.
- Added author profiles for Mo Yan, Yu Hua, and Eileen Chang, including documented life events, careers, literary features, and international significance.
- Added a verified quotation from Michael Berry’s translation of *To Live* via the NEA guide; other translated quotations remain edition-specific.
- Sources include Penguin Random House, the Nobel Prize, the National Endowment for the Arts, Skyhorse Publishing, University of Notre Dame, Publishers Weekly, NYRB Classics, and the universities of Hong Kong and Zhejiang.

### Batch 51 — Contemporary Chinese experimental fiction: Can Xue

- Replaced the generic description for *Five Spice Street* with a spoiler-free account of the rumor-driven narrative and its unstable portraits of identity.
- Added original-title and translator information and documented the novel’s first English-language publication as a full-length novel.
- Added a profile that records Can Xue’s family’s political persecution, interrupted schooling, self-education, experimental literary form, and international recognition without turning difficult circumstances into a simple origin story.
- Left a translated quotation pending because the catalog edition is not identified.
- Sources include MIT Contemporary Chinese Writers, Yale University Press, JSTOR Books, the International Booker Prize, Words Without Borders, and CUHK.

### Batch 52 — Bengali fiction: Bankim Chandra, Sarat Chandra, and Bibhutibhushan

- Replaced generic descriptions for *Anandamath*, *Kapalkundala*, *Devdas*, *Srikanta*, and *Aparajito* with spoiler-free, work-specific synopses.
- Added sourced title, publication, translation, and historical context. The framing of *Anandamath*'s religious nationalism is kept nuanced, and *Aparajito* is described without revealing its ending.
- Added a short opening quotation from SA Robbestad's English translation of *Devdas*; the translator and sample source are identified. Other translated quotations remain pending for edition verification.
- Added profiles for Bankim Chandra Chatterjee, Sarat Chandra Chattopadhyay, and Bibhutibhushan Bandyopadhyay, covering their careers, life events, literary context, and influence.
- Sources include Penguin India, Penguin Random House, Banglapedia, the 1911 *Encyclopaedia Britannica*, Encyclopedia.com, Google Books, and the Bibhutibhushan memorial site.

### Batch 53 — Bengali and Hindi–Urdu writing: Tarashankar, Jibanananda Das, and Premchand

- Replaced generic descriptions for *Ganadevata*, *Banalata Sen*, *Selected Poems*, *Godaan*, *Nirmala*, and *Sevasadan* with specific, spoiler-free accounts.
- Added title and publication context, distinguishing the title poem from Das’s variable collection contents and the Urdu and Hindi forms of Premchand’s *Sevasadan*.
- Added a brief quotation from Clinton B. Seely’s translation of “Banalata Sen.” Other quotation fields remain pending until the exact edition and translator can be checked.
- Added profiles for Tarashankar Bandyopadhyay, Jibanananda Das, and Munshi Premchand, with documented life events and their distinct contributions to Bengali and Hindi–Urdu literature.
- Sources include Banglapedia, Oxford University Press India, Penguin Random House India, Cambridge University Press, and translator Clinton B. Seely’s Parabaas publication.

### Batch 54 — Hindi modernism and regional fiction: Agyeya, Renu, and Nirmal Verma

- Replaced generic descriptions for *Shekhar: Ek Jeevani*, *Maila Anchal*, *Ve Din*, and *The Last Wilderness*.
- Added translation, publication, narrative, and literary-context notes, including the unfinished publication history of *Shekhar*, the regional form and village setting of *Maila Anchal*, and the distinction between Verma’s Prague experience and his fiction.
- Added profiles for Agyeya, Phanishwar Nath Renu, and Nirmal Verma, covering their political lives, literary careers, translations, and influence.
- Left translated quotations pending until the exact catalog edition and wording can be checked.
- Sources include Penguin Random House India, University of Lucknow, translator Indira Junghare’s introduction, Literaturforum Indien, Sahapedia, and *The Book Review*.

### Batch 55 — Urdu ghazal and fiction: Ghalib, Mir, Chughtai, and Hyder

- Replaced generic descriptions for *Selected Ghazals*, *Selected Poetry*, *Lihaaf and Other Stories*, and *River of Fire*.
- Added notes about variable anthology contents, the 1944 obscenity case around “Lihaaf,” and Hyder’s authorial English re-creation of *Aag Ka Darya*.
- Added researched profiles for Mirza Ghalib, Mir Taqi Mir, Ismat Chughtai, and Qurratulain Hyder, covering their literary careers, life events, political settings, and lasting influence.
- Left quotations pending until the collection, text, edition, and translator can be matched. No words are supplied from memory.
- Sources include Rekhta, Sahapedia, Dawn, New Directions, and peer-reviewed literary and legal scholarship.

### Batch 56 — Malayalam fiction: Basheer, Thakazhi, Vijayan, and M. T. Vasudevan Nair

- Replaced generic descriptions for *Balyakalasakhi*, *Pathummayude Aadu*, *Chemmeen*, *The Legends of Khasak*, and *Naalukettu*.
- Added title and translation context, including Basheer’s colloquial Malayalam, Vijayan’s self-translated English version, and Gita Krishnankutty’s English translation of *Naalukettu*.
- Added profiles for Vaikom Muhammad Basheer, Thakazhi Sivasankara Pillai, O. V. Vijayan, and M. T. Vasudevan Nair, documenting their literary work, political or professional lives, and influence.
- Left quotations pending until the catalog edition and translator can be confirmed.
- Sources include Oxford University Press India, University of Chicago Press, Sahitya Akademi, Kerala Tourism, Penguin Random House India, and the O. V. Vijayan Memorial.

### Batch 57 — Tamil classics and modern fiction: Tiruvalluvar, Kalki, Pudhumaipithan, and Perumal Murugan

- Replaced generic descriptions for *Tirukkural*, *Silappatikaram*, *Ponniyin Selvan*, *Selected Short Stories*, *One Part Woman*, and *Pyre*.
- Added specific, spoiler-free synopses and context about the *Tirukkural*’s structure, the uncertain traditional authorship of *Silappatikaram*, the serialized Chola story, and translation differences for Murugan’s novels.
- Added profiles for Thiruvalluvar, Ilango Adigal, Kalki Krishnamurthy, Pudhumaipithan, and Perumal Murugan. Classical authorship and biography are explicitly qualified where evidence is uncertain; documented events around Murugan’s book and the court ruling are distinguished from community claims.
- Left quotations pending where the exact edition and translator are not established.
- Sources include the Central Institute of Classical Tamil, Sahapedia, Penguin Random House India, Pushkin Press, Madras High Court records, and literary scholarship.

### Batch 58 — Kannada novels and plays: Kuvempu, Ananthamurthy, Karnad, and Karanth

- Replaced generic descriptions for *Malegalalli Madumagalu*, *Samskara*, *Tughlaq*, *Hayavadana*, and *Mookajjiya Kanasugalu*.
- Added translation and title context, including the variant English titles for *Malegalalli Madumagalu* and *Mookajjiya Kanasugalu*, A. K. Ramanujan’s translation of *Samskara*, and Karnad’s English self-translations.
- Added profiles for Kuvempu, U. R. Ananthamurthy, Girish Karnad, and Shivarama Karanth, recording their literary careers and influence across Kannada literature, theatre, and public life.
- Left translated quotations pending until the relevant catalog edition and translator can be confirmed.
- Sources include Penguin Random House India, Oxford/NYRB materials, Cambridge University Press, Ashoka University Archives, and the Bangalore International Centre.

### Batch 59 — Bengali and Punjabi: Mahasweta Devi, Amrita Pritam, Shiv Kumar Batalvi, and Gurdial Singh

- Replaced generic descriptions for *Hajar Churashir Maa*, *Breast Stories*, *Pinjar*, *Selected Poems*, *Loona*, and *Marhi Da Deeva*.
- Added Bengali title and English-translation context; distinguished the multiple editions and translators of *Selected Poems* and kept its contents edition-dependent.
- Added profiles for Mahasweta Devi, Amrita Pritam, Shiv Kumar Batalvi, and Gurdial Singh, including Devi’s literary work and Adivasi activism, Pritam’s Partition-era migration and modernist poetry, Batalvi’s performance career and the gendered retelling in *Loona*, and Singh’s teaching career and Malwai fiction.
- Left quotations pending where the catalog edition or English translator is not established; for *Breast Stories*, the translator is known but the passage still needs a text and page check.
- Sources include University of Chicago Press/Seagull Books, Sahitya Akademi, the Ramon Magsaysay Award Foundation, Penguin Random House India, and Punjab Lalit Kala Akademi.

### Batch 60 — Odia and Assamese literature: Senapati, Mohanty, Goswami, and Mahapatra

- Replaced generic descriptions for *Six Acres and a Third*, *Paraja*, *The Moth-Eaten Howdah of the Tusker*, and *Selected Poems* by Sitakant Mahapatra.
- Added title, regional-language, and translation context, including the multiple named translators of Senapati’s novel, Bikram K. Das’s *Paraja*, and Goswami’s self-translation; kept Mahapatra anthology contents edition-dependent.
- Added profiles for Fakir Mohan Senapati, Gopinath Mohanty, Indira Goswami, and Sitakant Mahapatra, covering language advocacy, administrative and research careers, widowhood and mediation work, and poetry and oral-tradition scholarship.
- Left quotations pending until the exact edition, translation, passage, and page can be verified.
- Sources include University of California Press, the Government of Odisha, Gopinath Mohanty’s literary archive, the Library of Congress, Sahitya Akademi, and *The Guardian*.

### Batch 61 — Major Hindi novels: Krishna Sobti and Dharamvir Bharati

- Replaced generic descriptions for *Zindaginama* and *Gunahon Ka Devta* with specific, spoiler-free accounts of their village panorama and Allahabad love story.
- Added title, language, and translation context, including the two translators of the 2016 English *Zindaginama* and Poonam Saxena’s *Chander & Sudha*.
- Added profiles for Sobti and Bharati, covering Partition and Sobti’s work across dialects, and Bharati’s Allahabad education, major writing, and long editorship of *Dharmayug*.
- Kept quotations pending until the intended Hindi or translated edition can be checked.
- Sources include Rajkamal Prakashan, *The Indian Express*, Hindustan Times, Routledge Encyclopedia of Modernism, and the National Book Trust of India.

### Batch 62 — Portuguese poetry and epic: Camões, Pessoa, and Sophia de Mello Breyner Andresen

- Replaced generic descriptions for *The Lusiads* and the *Selected Poems* entries for Pessoa and Andresen.
- Added context on the 1572 first edition and the epic’s ten-canto form, Pessoa’s differing heteronym voices and edition-specific anthologies, and the varying contents and translators of Andresen’s selected collections.
- Added profiles for all three writers, qualifying uncertain details in Camões’s biography and covering Pessoa’s English-educated childhood and literary archive, and Andresen’s poetry, translations, and opposition to dictatorship.
- Left quotations pending because the intended translations and anthology editions are not identified in the catalog.
- Sources include the Library of Congress, Portugal’s National Pantheon, Casa Fernando Pessoa, Penguin Classics, Grove Atlantic, Porto Editora, and the National Library of New Zealand.

### Batch 63 — Polish poetry and Danish writing: Szymborska and Karen Blixen

- Replaced generic descriptions for *Poems, New and Collected*, *Out of Africa*, and *Seven Gothic Tales*.
- Added the exact contents and translators of Szymborska’s collected English volume, Blixen’s two publishing names and the English-to-Danish rewrite of *Seven Gothic Tales*, and the memoir’s colonial settler context.
- Added profiles for Szymborska and Blixen, covering Szymborska’s long editorial career and Nobel recognition, and Blixen’s Kenya years, return to Denmark, and bilingual literary career.
- Kept quotations pending until the selected poem or passage and the exact translation are checked.
- Sources include Faber Poetry/Hachette India, the Wisława Szymborska Foundation, Penguin Classics, and the Karen Blixen Museum.

### Batch 64 — Chinese classics: Confucius and Laozi

- Replaced the generic descriptions for the *Analects* and *Tao Te Ching* with source-checked accounts of each text’s form, ideas, and transmission.
- Added context for the *Analects* as a text compiled and transmitted after Confucius, and for the *Daodejing* title, manuscript evidence, and debated attribution to Laozi.
- Added researched profiles for Confucius and Laozi, clearly distinguishing Confucius’s traditionally reported biography from later literary traditions and Laozi’s uncertain historicity from the traditional archivist story.
- Left quotations pending because the catalog does not identify a translation; both works have substantially varying English wordings.
- Sources: Stanford Encyclopedia of Philosophy entries on Confucius and Laozi.

### Batch 65 — Korean literature: Han Kang

- Replaced generic descriptions for *Human Acts* and *The White Book* with spoiler-free synopses grounded in the 1980 Gwangju uprising and the latter book’s elegiac sequence of white objects.
- Added context about the Korean titles, historical subjects, Deborah Smith’s English translations, and *The White Book*’s 2018 International Booker shortlist.
- Added a sourced profile covering Han’s move from Gwangju to Seoul, poetry and prose debuts, literary background, recurring formal concerns, and 2024 Nobel Prize.
- Left quotations pending because the catalog does not name a particular English edition.
- Sources: Swedish Academy/Nobel Prize biobibliography, The Booker Prizes, and Penguin Random House.

### Batch 66 — Korean literature: Hwang Sok-yong

- Replaced generic descriptions for *The Guest* and *At Dusk* with specific synopses grounded in the Korean War massacre narrative and the architect’s reckoning with modernization.
- Added the Hwanghae exorcism structure and confirmed Sora Kim-Russell’s translation and *At Dusk*’s prize history.
- Added a researched profile covering Hwang’s childhood displacement, Vietnam War service, labor activism, exile after his 1989 North Korea visit, imprisonment, and literary significance.
- Kept quotations pending because the catalog does not identify an English edition.
- Sources include the Digital Library of Korean Literature, Scribe Publications, Seven Stories Press, and PEN America.

### Batch 67 — Vietnamese classic: Nguyễn Du

- Replaced the generic description for *The Tale of Kiều* with a spoiler-free synopsis of Kiều’s family sacrifice and the poem’s ethical tensions.
- Added the poem’s alternate title, Chinese source, 3,254-line lục bát form, chữ Nôm script, and translation-specific caution.
- Added a researched profile on Nguyễn Du’s life across dynastic change, court service, literary range, and the work’s cultural significance.
- Left quotations pending because the catalog does not identify which English translation to quote.
- Sources include the Library of Congress, Vietnamese Nôm Preservation Foundation, Yale University Press, and Vietnam News Agency.

### Batch 68 — Philippine literature: José Rizal

- Replaced generic descriptions for *Noli Me Tángere* and *El Filibusterismo* with specific, spoiler-free synopses of Ibarra/Simoun and their different approaches to colonial injustice.
- Added publication history, Spanish-language context, title variants across English editions, and the sequel relationship.
- Added a sourced profile covering Rizal’s education, reform advocacy, novels, Dapitan exile, execution, and literary significance. His opposition to armed revolt is distinguished from the later uses of his martyrdom.
- Kept quotations pending because both novels have many English translations and variant titles.
- Sources include the Library of Congress, University of Michigan Library, Penguin Random House, and National Museum of the Philippines.

### Batch 69 — Indonesian literature: Pramoedya Ananta Toer

- Replaced generic descriptions for *This Earth of Mankind* and *Child of All Nations* with specific accounts of Minke’s development in the Dutch East Indies.
- Added the Buru Quartet sequence, the novels’ historical setting, Max Lane translation context, and how the series was first told orally to fellow prisoners.
- Added a sourced profile on Pramoedya’s imprisonment, Buru Island writing process, censorship, and the quartet’s importance to Indonesian literary history.
- Left quotations pending until the catalog identifies the intended Max Lane edition or another translation.
- Sources include the Ramon Magsaysay Award Foundation, Penguin Random House, Google Books, and PEN America.

### Batch 70 — Indonesian literature: Eka Kurniawan

- Replaced the generic description for *Beauty Is a Wound* with a specific account of Dewi Ayu’s return and the multigenerational saga across Indonesian history.
- Added the work’s Indonesian storytelling influences, its historical frame, and Annie Tucker’s English translation.
- Added a sourced profile covering Kurniawan’s philosophy studies, literary beginnings, international readership, and blend of local narrative traditions with political history.
- Left quotations pending until the catalog identifies the intended English edition.
- Sources include New Directions Publishing, UNESCO Courier, the Booker Prizes, and Kyoto University’s Center for Southeast Asian Studies.

### Batch 71 — Chinese drama: Lao She

- Replaced the generic description for *Teahouse* with a spoiler-free account of its three-act, fifty-year panorama through one Beijing public space.
- Added its 1957 date, ensemble scale, Beijing dialect, and a note that English translations differ.
- Added a sourced profile of Lao She’s Manchu Beijing background, London teaching years, literary range, persecution, and the uncertainty around the reported circumstances of his death.
- Left quotations pending because the catalog does not specify a translation.
- Sources include Columbia University Press, the Academy of Chinese Studies, and English Heritage.

### Batch 72 — South African fiction: J. M. Coetzee

- Replaced generic descriptions for *Waiting for the Barbarians* and *Life & Times of Michael K* with work-specific, spoiler-free synopses.
- Added context for the unnamed imperial setting, the civil-war setting, and the latter novel’s 1983 Booker Prize.
- Added a sourced profile tracing Coetzee’s education, computer work, teaching, fiction, double Booker recognition, Nobel Prize, and debated political reception.
- Kept quotations pending until the catalog’s intended edition is identified.
- Sources include the South African Government, The Booker Prizes, Penguin Random House, and the Nobel Prize.

### Batch 73 — European drama: Ibsen and García Lorca

- Replaced generic descriptions for *A Doll’s House*, *Blood Wedding*, and *The House of Bernarda Alba* with work-specific accounts of their domestic conflicts and theatrical forms.
- Added context on *Et dukkehjem*, Ibsen’s 1879 publication and Laura Kieler background, and Lorca’s 1936 final play and popular theater influences.
- Added a sourced Lorca profile covering the Generation of ’27, La Barraca, duende, his arrest and execution, and the still-unknown burial place. The circumstances are stated without unsupported detail.
- Left quotations pending because the catalog does not identify a specific English translation.
- Sources include the Virtual Ibsen Centre, UNESCO, Bloomsbury, Editorial Edaf, the Poetry Foundation, and Spanish Archives.

### Batch 74 — Egyptian literature: Naguib Mahfouz

- Replaced generic descriptions for *The Cairo Trilogy* and *Children of Gebelawi* with specific synopses of the al-Jawad family saga and the alley novel’s layered allegory.
- Added trilogy sequence, dates, span, translator details, and the variant English titles and complicated publication history of *Awlād ḥāratinā*.
- Expanded Mahfouz’s profile to cover his Cairo-centered career, Arabic-language Nobel distinction, the nuanced controversy surrounding the novel’s serial and book publication, and the lasting effects of the 1994 attack.
- Left quotations pending because the English editions and translations are not specified.
- Sources include Penguin Random House, the American University in Cairo Press, and *Al-Ahram Weekly*.

### Batch 75 — East African fiction: Abdulrazak Gurnah

- Replaced generic descriptions for *Paradise*, *By the Sea*, and *Afterlives* with distinct, spoiler-aware accounts of Yusuf’s coming of age, two asylum seekers’ intertwined memories, and several generations under German colonial rule.
- Added publication and historical context, including the relationship between *Paradise* and *Afterlives*, and clarified that the novels were originally written in English.
- Added a sourced profile tracing Gurnah’s flight from Zanzibar, his writing in English while in exile, his academic career, literary influences, and Nobel recognition.
- Left exact quotations pending until a publication text is selected.
- Sources include the Nobel Prize, The Booker Prizes, Bloomsbury, and Penguin Random House.

### Batch 76 — Turkish and Afghan fiction: Orhan Pamuk and Khaled Hosseini

- Replaced generic descriptions for Pamuk’s *My Name Is Red*, *Snow*, and *The Black Book*, and Hosseini’s *A Thousand Splendid Suns*.
- Added Ottoman miniature painting and translation context for *My Name Is Red*, Kars’s political setting for *Snow*, Istanbul’s role and the two English translations of *The Black Book*, and the title’s Persian poetic source for Hosseini’s novel.
- Added sourced profiles for both authors, including Pamuk’s early art studies and Istanbul-centered career and Hosseini’s family’s move from Kabul to Paris and asylum in the United States, his medical career, and refugee advocacy.
- Left quotations pending where the catalog does not specify the intended English edition; Pamuk’s translation variants are noted explicitly.
- Sources include the Nobel Prize, Orhan Pamuk’s official website, Penguin Random House, and Khaled Hosseini’s official website.

### Batch 77 — Nigerian literature: Wole Soyinka and Amos Tutuola

- Replaced generic descriptions for *The Interpreters*, *Death and the King’s Horseman*, and *The Palm-Wine Drinkard* with work-specific accounts and historical framing.
- Clarified that Soyinka’s play draws on a 1946 event in Oyo and cautioned against reducing its ethical conflict to a simple cultural clash; added the novel’s nonlinear structure and Tutuola’s Yoruba oral-storytelling context.
- Added researched profiles for Soyinka and Tutuola, covering Soyinka’s education, civil-war imprisonment, theater, and Nobel recognition, and Tutuola’s Abeokuta background, early work, first novel, and Nigerian Broadcasting Corporation years.
- Left quotations pending until the intended English edition is known.
- Sources include Churchill College, Bloomsbury, W. W. Norton, Grove Atlantic, and the Harry Ransom Center.

### Batch 78 — Senegalese and South African fiction: Ousmane Sembène and Nadine Gordimer

- Replaced generic descriptions for *God’s Bits of Wood*, *Xala*, *July’s People*, and *Burger’s Daughter* with specific, spoiler-aware accounts.
- Added the Dakar–Niger strike setting and Wolof title context for Sembène, and the speculative uprising, reversed dependence, and double-edged title of Gordimer’s *July’s People*.
- Added researched profiles covering Sembène’s worker and filmmaker background, and Gordimer’s anti-apartheid writing, censorship, and Nobel Prize.
- Kept quotes pending until the catalog’s intended translations/editions are confirmed.
- Sources include Université Cheikh Anta Diop de Dakar, the Museum of Modern Art, the Bibliothèque nationale de France, Penguin Random House, and South African History Online.

### Batch 79 — Palestinian literature: Ghassan Kanafani and Mahmoud Darwish

- Replaced generic descriptions for *Men in the Sun*, *Returning to Haifa*, and *Memory for Forgetfulness* with specific, spoiler-aware accounts of refugee journeys, return to a former home, and Beirut under siege.
- Added translation and publication context for the English versions, including Barbara Harlow and Karen Riley for *Returning to Haifa* and Ibrahim Muhawi for *Memory for Forgetfulness*.
- Added two verified, short translated quotations with named translators and edition sources; other quotations remain pending until the translation can be fixed.
- Added profiles for Kanafani and Darwish, with sourced accounts of displacement, exile, writing, political roles, and literary significance.
- Sources include Verso, the Palestine-Israel Journal, the United Nations digital library, University of California Press, and the Academy of American Poets.

### Batch 80 — Nigerian women’s fiction: Flora Nwapa, Buchi Emecheta, and Chimamanda Ngozi Adichie

- Replaced generic descriptions for *Efuru*, *The Joys of Motherhood*, and *Americanah* with specific, spoiler-aware accounts.
- Added Igbo community, Uhamiri, and Oguta context for *Efuru*; the colonial Lagos setting and motherhood’s social and material costs for Emecheta; and the migration, race, blog, and return-home structure of Adichie’s novel.
- Added researched profiles for all three authors, including Nwapa’s pioneering publishing work, Emecheta’s London years as a single parent and student, and Adichie’s education and international literary career.
- Left quotations pending until an intended edition is identified.
- Sources include Oxford Academic, Bloomsbury, Penguin, and the authors’ official websites.

### Batch 81 — Major modern Korean novels

- Replaced generic descriptions and strengthened synopsis/context notes for Yi Kwang-su’s *The Heartless*, Hwang Sun-won’s *Trees on a Slope*, Park Kyung-ni’s *Land*, and Kim Young-ha’s *I Have the Right to Destroy Myself*.
- Added researched profiles for all four authors. Yi’s record includes both early nationalist activism and later collaboration with Japanese colonial authorities; volume counts for *Land* are qualified because editions count them differently.
- Left quotations pending until the English wording can be tied to an identified translation and edition.
- Sources include the Digital Library of Korean Literature (LTI Korea), KLWAVE, Cambridge University Press, and University of Hawai‘i Press-related records.

### Batch 82 — Major Urdu literature: Iqbal, Faiz, Husain, and Qudsia

- Replaced generic descriptions for *Asrar-e-Khudi*, *Bang-e-Dra*, Faiz’s *Selected Poems*, *Basti*, *The Weary Generations*, and *Raja Gidh* with work-specific accounts and translation/edition qualifications.
- Added researched profiles for Muhammad Iqbal, Faiz Ahmed Faiz, Intizar Husain, Abdullah Hussain, and Bano Qudsia.
- Kept exact quotations pending; anthology contents and translated wording depend on edition.
- Sources include Encyclopaedia Iranica, Project Gutenberg’s 1920 Nicholson translation, the Library of Congress, Oxford University Press Pakistan, New York Review Books, Peter Owen Publishers, and Dawn.

### Batch 83 — Vietnamese and Filipino novels

- Replaced generic descriptions for *Paradise of the Blind*, *The Woman Who Had Two Navels*, and *The Rosales Saga* with work-specific descriptions and contextual notes.
- Added researched profiles for Dương Thu Hương, Nick Joaquín, and F. Sionil José.
- Clarified that the Rosales Saga is a five-novel cycle and that internal story chronology differs from composition order; left quotations pending.
- Sources include Kirkus Reviews, Publishers Weekly, Anvil Publishing, the Philippine National Commission for Culture and the Arts, De La Salle University, and the University of Santo Tomas.

### Batch 84 — Major Thai novels

- Replaced generic descriptions for *The Judgment* and *The White Shadow*, including the village gossip and social exclusion at the center of Korbjitti’s novel and the nonlinear coming-of-age form of Sangsuk’s.
- Added researched profiles for Chart Korbjitti and Saneh Sangsuk, including Korbjitti’s two S.E.A. Write Awards and Sangsuk’s English translation history.
- Kept quotations pending until wording can be checked against a named translation and edition.
- Sources include Howling Books, Words Without Borders, Chulalongkorn University’s translation database, and Thaifiction’s English-edition record.

### Batch 85 — Classical Persian poetry and epic

- Replaced generic descriptions for Ferdowsi’s *Shahnameh*, Khayyam’s *Rubaiyat*, Hafez’s *Divan*, and Rumi’s *Masnavi* with specific accounts and translation-aware context.
- Added researched profiles for all four poets, qualifying uncertain biographical dates and the disputed attribution of Khayyam quatrains.
- Kept quotations pending because the works exist in many selections and translations; the note specifies that any future quote must identify its translator and edition.
- Sources include Encyclopaedia Iranica and the Library of Congress.

### Batch 86 — Modern Iranian fiction

- Replaced generic descriptions for *The Colonel* and *Women Without Men* with specific, spoiler-aware summaries.
- Added researched profiles for Mahmoud Dowlatabadi and Shahrnush Parsipur, including the rural and political contexts of their writing and Parsipur’s record of imprisonment and exile.
- Named Tom Patterdale’s 2011 English translation for *The Colonel* and Faridoun Farrokh’s 2026 English translation for *Women Without Men*; exact quotations remain pending until an edition is selected.
- Sources include Haus Publishing, English PEN, Penguin, and the Booker Prizes.

### Batch 87 — Major modern Turkish literature

- Replaced generic descriptions for *Memed, My Hawk*, *Madonna in a Fur Coat*, *A Mind at Peace*, and Nâzım Hikmet’s *Selected Poems*.
- Added researched profiles for Yaşar Kemal, Sabahattin Ali, Ahmet Hamdi Tanpınar, and Nâzım Hikmet. Qualified Yaşar Kemal’s conflicting reported birth years and noted uncertainty around details of Ali’s death.
- Named the English translators for publisher-supported editions of the novels; exact quotes remain pending where the selected edition is not fixed.
- Sources include Penguin, Penguin Random House, Oxford Bibliographies, the Academy of American Poets, and Türkiye’s Ministry of Culture and Tourism.

### Batch 88 — Major modern Egyptian novels

- Replaced generic descriptions for *The Return of the Spirit*, *Zaat*, and *The Yacoubian Building* with specific accounts and relevant historical/formal context.
- Added profiles for Tawfiq al-Hakim, Sonallah Ibrahim, and Alaa Al Aswany. Updated Ibrahim’s life dates through the 2025 obituary record and described the newspaper material in *Zaat* as embedded documentary fragments in a novel.
- Named William Maynard Hutchins for the recent English translation of *The Return of the Spirit*, Anthony Calderbank for *Zaat*, and Humphrey Taman Davies for *The Yacoubian Building*; no exact quotes were added without an edition selection.
- Sources include the American University in Cairo Press, Penguin, Ahram Online, Fourth Estate, and Penguin Random House.

### Batch 89 — Major Palestinian and Iraqi novels

- Replaced generic descriptions for Emile Habibi’s *The Secret Life of Saeed*, Sahar Khalifeh’s *Wild Thorns*, Abdul Rahman Munif’s *Cities of Salt*, Sinan Antoon’s *The Corpse Washer*, and Ahmed Saadawi’s *Frankenstein in Baghdad*.
- Added researched profiles for all five authors, including Khalifeh’s work founding women’s affairs centers, Munif’s training in petroleum economics, Antoon’s self-translation, and Saadawi’s Arabic Prize win and Booker shortlist.
- Named translators where confirmed: Trevor LeGassick and Elizabeth Fernea for *Wild Thorns*, Peter Theroux for *Cities of Salt*, Sinan Antoon for *The Corpse Washer*, and Jonathan Wright for *Frankenstein in Baghdad*. Quotes remain pending until exact wording is checked against the chosen edition.
- Sources include Haus Publishing, Saqi Books, Penguin Random House, Yale University Press, and the University of Leeds.

### Batch 90 — Major Palestinian and Lebanese writing

- Replaced generic descriptions for Mahmoud Darwish’s *Selected Poems*, Badr Shakir al-Sayyab’s *Selected Poems*, Khalil Gibran’s *The Prophet*, and Amin Maalouf’s *Samarkand* and *Leo Africanus*.
- Added profiles for Darwish, al-Sayyab, Gibran, and Maalouf, including Darwish’s displacement and exile, al-Sayyab’s role in modern Arabic free verse, Gibran’s bilingual writing and visual art, and Maalouf’s move from Lebanon to France during the civil war.
- Marked poetry anthology contents and translated wording as edition-dependent; named Russell Harris for *Samarkand* and Peter Sluglett for *Leo Africanus*.
- Sources include the Academy of American Poets, Poetry Foundation, Routledge, Banipal, the Gibran National Committee, Macmillan, Hachette UK, and Bibliotheca Alexandrina.

### Batch 91 — Major European classics, Chinese science fiction, and Tagore

- Replaced generic descriptions for Pirandello’s *Six Characters in Search of an Author* and Tagore’s *Gitanjali*.
- Added profiles for Pirandello, Cervantes, Kafka, Liu Cixin, and Bảo Ninh, including Pirandello’s Nobel recognition, Cervantes’s captivity and publication of *Don Quixote* in two parts, Kafka’s posthumous publication history, Liu’s engineering career and Hugo win, and Bảo Ninh’s wartime service.
- Clarified that the 1912 English *Song Offerings* is Tagore’s own selection and prose translation from several Bengali collections, and that the contents of English poetry anthologies vary by edition.
- Sources include Penguin Random House, Cambridge University Press, Oxford University Press, the Franz Kafka Museum, Macmillan, and the Library of Congress.

### Batch 92 — Major Lebanese and Israeli fiction

- Replaced generic descriptions for Hanan al-Shaykh’s *The Story of Zahra*, Elias Khoury’s *Gate of the Sun*, Amos Oz’s *A Tale of Love and Darkness*, and David Grossman’s *To the End of the Land*.
- Added researched profiles for all four authors. Correctly described Oz’s work as a memoir, and distinguished Khoury’s fictional reconstruction from documentary testimony.
- Named Nicholas de Lange for the English edition of Oz’s memoir, Humphrey Davies for *Gate of the Sun*, and Jessica Cohen for *To the End of the Land*. Left *The Story of Zahra* translation attribution unset because the consulted publisher record did not identify the translator.
- Sources include Penguin Random House, the American University of Beirut, the Amos Oz official site, the Israeli Institute for Hebrew Literature, and the National Library of Israel.

### Batch 93 — Major Syrian, Omani, and Afghan writing

- Replaced generic descriptions for Nizar Qabbani’s *Selected Poems*, Adonis’s *Selected Poems*, Jokha Alharthi’s *Celestial Bodies*, Atiq Rahimi’s *Earth and Ashes*, and Zakaria Tamer’s *Tigers on the Tenth Day*.
- Added profiles for all five authors, including Qabbani’s diplomatic and publishing career, Adonis’s prison and exile followed by journal founding in Beirut, Rahimi’s move from Kabul to France, and Tamer’s forced resignation after publishing anti-tyranny writing.
- Named Marilyn Booth for *Celestial Bodies*, Erdağ Göknar for *Earth and Ashes*, and Denys Johnson-Davies for the English Tamer collection. Marked the variable poetry collections as edition-dependent.
- Sources include Oxford Bibliographies, the Library of Congress, the Academy of American Poets, Yale University Press, the International Booker Prize, Penguin Random House, and Banipal.

### Batch 94 — Major African fiction and theatre

- Replaced generic descriptions for *Cry, the Beloved Country*, *A Dry White Season*, *When Rain Clouds Gather*, *Master Harold...and the Boys*, *The Beautyful Ones Are Not Yet Born* (catalog spelling normalized), *Changes*, *Nervous Conditions*, and *Jagua Nana*.
- Added profiles for Alan Paton, André Brink, Bessie Head, Athol Fugard, Ayi Kwei Armah, Ama Ata Aidoo, Tsitsi Dangarembga, and Cyprian Ekwensi.
- Covered Paton’s prison-reform work, Brink’s censorship, Head’s refuge in Botswana, Fugard’s exposure to apartheid law as a court clerk, and the Ghanaian, Nigerian, and Zimbabwean literary contexts. Kept plot and context language specific to each work.
- Sources include South African History Online, Simon & Schuster, Waveland Press, Hachette UK, the South African government, the University of Cape Coast, Oxford University, Faber, Graywolf Press, and the National Open University of Nigeria.

### Batch 95 — Major Francophone African literature

- Replaced generic descriptions for Léopold Sédar Senghor’s *Selected Poems*, Kateb Yacine’s *Nedjma*, Assia Djebar’s *Fantasia: An Algerian Cavalcade*, Mohamed Choukri’s *For Bread Alone*, and Ahmadou Kourouma’s *The Suns of Independence*.
- Added researched profiles for all five authors. Identified the Dorothy S. Blair translation of *Fantasia* and Paul Bowles’s English translation of *For Bread Alone*; described Choukri’s work as autobiographical memoir and noted that its publication history varies by language and edition.
- Recorded edition-dependent contents for *Selected Poems* and left all five quote fields pending rather than supply excerpts without exact, edition-specific verification.
- Sources include the Poetry Foundation, Académie française, Yale University, University of Virginia Press, Encyclopedia.com, Saqi Books, Banipal, and Lynne Rienner Publishers.

### Batch 96 — Major Egyptian, Hebrew, Persian, and Italian writers

- Replaced the generic description for A. B. Yehoshua’s *The Lover*, highlighting its shifting narrators and the setting of the 1973 Yom Kippur War.
- Added profiles for Taha Hussein, S. Y. Agnon, A. B. Yehoshua, Sadeq Hedayat, and Giuseppe Tomasi di Lampedusa, covering Hussein’s educational reforms, Agnon’s Nobel recognition, Yehoshua’s place in modern Hebrew fiction, Hedayat’s modernist and folklore work, and Lampedusa’s posthumously published *The Leopard*.
- Kept quotations pending until exact wording can be checked in edition-specific texts.
- Sources include the American University in Cairo Press, Al-Ahram Weekly, the National Library of Israel, the Israeli Institute for Hebrew Literature, Halban Publishers, Encyclopaedia Iranica, and Treccani.

### Batch 97 — Major Kenyan, Zimbabwean, and Moroccan fiction

- Replaced generic descriptions for Grace Ogot’s *The Promised Land*, Meja Mwangi’s *Going Down River Road*, Yvonne Adhiambo Owuor’s *Dust*, Dambudzo Marechera’s *The House of Hunger*, and Tahar Ben Jelloun’s *The Sand Child*.
- Added author profiles for all five, including Ogot’s work across nursing, broadcasting, politics, and literature; Mwangi’s focus on urban working-class lives; Owuor’s Caine Prize recognition; Marechera’s exile and literary significance; and Ben Jelloun’s Goncourt-recognized sequel.
- Named Alan Sheridan as the translator of *The Sand Child*. Left excerpts pending without reliable edition-specific wording.
- Sources include Oxford University Press, African Books Collective, Bloomsbury, Encyclopedia.com, Penguin Random House, Granta, and Johns Hopkins University Press.

### Batch 98 — Major Australian fiction

- Replaced generic descriptions for Patrick White’s *Voss* and *The Tree of Man*, Miles Franklin’s *My Brilliant Career*, Christina Stead’s *The Man Who Loved Children*, and Peter Carey’s *Oscar and Lucinda* and *True History of the Kelly Gang*.
- Added profiles for White, Franklin, Stead, and Carey. Included White’s 1973 Nobel Prize, Franklin’s role in establishing Australia’s major novel award, Stead’s transnational career, and Carey’s two Booker wins.
- Kept the distinction between Carey’s fictional Ned Kelly narration and historical record; described Stead’s novel as fiction informed by family experience rather than autobiography.
- Sources include the Australian Museum, National Museum of Australia, Australian Dictionary of Biography, Penguin, the Booker Prizes, and Carey’s official biography.

### Batch 99 — Māori, Samoan, and New Zealand literature

- Replaced generic descriptions for Katherine Mansfield’s *The Garden Party and Other Stories*, Janet Frame’s *Owls Do Cry*, Patricia Grace’s *Potiki*, and Albert Wendt’s *Leaves of the Banyan Tree*.
- Added profiles for Mansfield, Frame, Grace, Wendt, Witi Ihimaera, and Eleanor Catton.
- Verified one short quotation from the public-domain text of Mansfield’s “The Garden-Party.”
- Sources include Te Ara, the Library of Congress, Project Gutenberg, Penguin Random House, University of Hawaiʻi Press, Read NZ, the Arts Foundation, and the Booker Prizes.

### Batch 100 — Major Australian novels and authors

- Replaced generic descriptions for Thomas Keneally’s *Schindler’s Ark*, Tim Winton’s *Cloudstreet*, Richard Flanagan’s *The Narrow Road to the Deep North*, and Alexis Wright’s *Carpentaria*.
- Added profiles for Keneally, Winton, Flanagan, and Wright. Preserved the distinction between historical fiction and documentation in Keneally, and between Flanagan’s fictional characters and the family history that informed his novel.
- Sources include the Booker Prizes, Australian Museum, Pan Macmillan, National Portrait Gallery, University of Tasmania, Giramondo Publishing, and the Australian National Portrait Gallery.

### Batch 101 — Major Somali and Angolan literature

- Replaced generic descriptions for Nuruddin Farah’s *Maps* and *From a Crooked Rib*, Nadifa Mohamed’s *The Orchard of Lost Souls*, and José Eduardo Agualusa’s *The Book of Chameleons*.
- Added profiles for Farah, Mohamed, Agualusa, and Ben Okri. Recorded Farah’s exile in the context of his fiction, Mohamed’s Hargeisa-to-London background, Agualusa’s Portuguese-language literary context, and Okri’s experience of the Nigerian Civil War and Booker recognition.
- Identified Daniel Hahn as the translator of *The Book of Chameleons* and noted the title’s adaptation from the Portuguese *O Vendedor de Passados*.
- Sources include the Neustadt Prize, Oxford University Press, Penguin Random House, Macmillan, the Dublin Literary Award, Simon & Schuster, and the Booker Prizes.

### Batch 102 — Vincent Eri and Papua New Guinean fiction

- Replaced the generic description for Vincent Eri’s *The Crocodile* and added a researched author profile.
- Described the novel through Hoiri’s perspective and the collision between local understandings of justice and wartime colonial authority; identified it as the first novel by a Papua New Guinean.
- Kept the quotation pending because no edition-checked excerpt was available.
- Sources include the Australian Dictionary of Biography and a contemporary review in *New Guinea Writing*.

### Batch 103 — Chingiz Aitmatov

- Replaced generic descriptions for *Jamila*, *The Day Lasts More Than a Hundred Years*, and *The White Ship*; added a researched profile for Aitmatov.
- Connected the books to Kyrgyz oral traditions, landscape, memory, artistic awakening, and changing social conditions. Clarified that “mankurt” is a literary figure from a legend in Aitmatov’s novel, not a neutral historical label.
- Left quotations pending until exact wording and translator can be checked against an edition.
- Sources include the United Nations, Indiana University Press, JSTOR, Kirkus Reviews, and *El País*.

### Batch 104 — Major Uzbek literature

- Replaced generic descriptions for Alisher Navoi’s cataloged *The Treasury of Mysteries*, Abdulla Qodiriy’s *Bygone Days*, and Cho‘lpon’s *Night and Day*; added profiles for all three authors.
- Flagged a likely title conflation: “The Treasury of Mysteries” is conventionally Nizami Ganjavi’s *Makhzan al-asrar*, while Navoi’s first *Khamsa* poem is *Hayrat al-abrar*. The underlying edition should be checked before treating the catalog title as settled.
- Treated the missing “Day” half of Cho‘lpon’s planned diptych carefully; accounts of how the manuscript was lost are not presented as established fact.
- Sources include the Government of Uzbekistan, Explore Uzbekistan, JSTOR, Shaxs.uz, and Uzbek literary scholarship.

### Batch 105 — Major Kazakh literature

- Replaced generic descriptions for Abai Qunanbaiuly’s *The Book of Words*, Mukhtar Auezov’s *The Path of Abai*, and Olzhas Suleimenov’s *AZ i IA*; added profiles for all three.
- Explained that Abai’s *Qara Sozder* also appears in English as *Words of Edification* and that the collection consists of separate prose reflections. Described Auezov’s cycle as historical fiction rather than documentary biography.
- Framed Suleimenov’s linguistic claims as influential but contested, and described *AZ i IA* as a hybrid literary and historical intervention rather than settled scholarly consensus.
- Sources include Abai Institute, Auezov Institute, Government of Kazakhstan, and *Slavic Review*.

### Batch 106 — Major Tajik and Persian literature

- Replaced generic descriptions for Sadriddin Ayni’s *The Death of the Usurer*, Mirzo Tursunzoda’s *Selected Poems*, and Nizami Ganjavi’s *The Khamsa*; added profiles for all three.
- Clarified title variants for Ayni’s novella and Tursunzoda’s edition-dependent anthology. Described Nizami’s *Khamsa* as five separate poems and identified its Persian-language literary context and influence.
- Sources include *Encyclopaedia Iranica*, University of Central Asia, Tajik literary scholarship, and the Tajikistan Ministry of Foreign Affairs.

### Batch 107 — Major Azerbaijani literature and attribution

- Replaced generic descriptions for Mirza Fatali Akhundov’s *Selected Plays* and *Ali and Nino*, and added researched author profiles for Akhundov and the pseudonym Kurban Said.
- Presented the attribution of *Ali and Nino* as disputed: Lev Nussimbaum is supported by some research, Elfriede von Ehrenfels held the pseudonym registration, and Yusif Vazir Chamanzaminli has also been proposed. No single attribution is stated as settled fact.
- Corrected the Navoi title note: Nizami’s *Makhzan al-asrar* is commonly translated as *The Treasury of Secrets*, while Navoi’s corresponding *Khamsa* poem is *Hayrat al-abrar*.
- Sources include *Encyclopaedia Iranica*, the Encyclopedia of Romantic Nationalism in Europe, Boydell & Brewer, Penguin, and the Georgian Encyclopedia.

### Batch 108 — Indo-Fijian literature

- Completed the final generic description and author profile for Subramani’s *The Fantasy Eaters*.
- Kept this work in the Pacific section: it is an influential Indo-Fijian collection, not part of the Indian regional/niche section deferred for later. Connected its stories’ experimental form with indenture, memory, diaspora, and belonging in Fiji.
- Identified the 1988 collection’s expanded reissue as *Wild Flowers* (2017); left an excerpt pending edition-level verification.
- Sources include the University of Warwick, University of Fiji, and the 1988 edition record.

### Batch 109 — Verified quotation pass

- Added checked excerpts for Stendhal’s *The Red and the Black* (Horace B. Samuel translation) and *The Charterhouse of Parma* (C. K. Scott Moncrieff translation), each linked to the consulted Project Gutenberg edition.
- Recalculated coverage: 209 of 640 entries now have sourced quotations; the remaining 431 stay explicitly pending until exact wording and edition details can be verified.

### Batch 110 — Major French works

- Added sourced quotations for Molière’s *The Misanthrope* and Voltaire’s *Candide* from French-language editions, clearly labeled as original French and tied to the speaker or chapter.
- Added a *Zadig* excerpt from the 1749 English edition; its title page does not credit a translator, so the attribution says so explicitly.
- Recalculated coverage: 212 of 640 entries have sourced quotations; 428 remain pending verification.

### Batch 111 — Major Balzac novels

- Added edition-checked quotations for *Father Goriot* (Ellen Marriage), *Lost Illusions* (Ellen Marriage), and *Cousin Bette* (James Waring).
- Recorded each speaker or narrator and kept the translator tied to the consulted English edition.
- Recalculated coverage: 215 of 640 entries have sourced quotations; 425 remain pending verification.

### Batch 112 — Major Zola novels

- Added French-original excerpts for *Germinal*, *Nana*, and *Thérèse Raquin*, with the speaker or narrative location labeled and each linked to the consulted text.
- Recalculated coverage: 218 of 640 entries have sourced quotations; 422 remain pending.

### User-supplied dossier — William Gaddis

- Added Gaddis's profile and four novels: *The Recognitions*, *J R*, *Carpenter's Gothic*, and *A Frolic of His Own*.
- Added reusable author and book dossier fields and page sections, plus a copyable template and field guide.
- Preserved the award-year discrepancy in the supplied dossier for *A Frolic of His Own*. Quotation candidates remain clearly marked for edition-level verification.

### User-supplied dossier — John Barth

- Added Barth's profile and six foundational early books, with publication details, summaries, formal features, themes, curiosities, career connections, and database-ready fields.
- Recorded twelve later works on the author page as a reading-map list, without creating unsupported full book profiles for them.
- Kept suggested quotations as candidates or locators until wording and edition pages are verified.

### User-supplied dossiers — William H. Gass and Robert Coover

- Added each author's profile and five selected works, with publication data, work summaries, forms, themes, career connections, awards, further-reading lists, and dossier sources.
- Added a separate note key for William H. Gass's *The Tunnel* so it remains distinct from Ernesto Sábato's novel of the same title.
- Captured the dossier's quotation candidates and their source limitations. Gass's source passages are recorded with edition-specific pagination caveats; Coover's excerpt candidates remain pending where the dossier supplied no stable edition page or direct source URL.
- Reusable dossier sections remain available for the next author or book profile.

### Catalog audit and quotation handoff

- A follow-up content audit found 16 stale generic synopsis records in the supplemental book notes even though their catalog descriptions were already specific. Replaced those stale summaries with the matching specific descriptions so the detailed book view no longer shows generic copy.
- The author-page audit found generated placeholder prose leaking through fields the API did not recognize. Expanded the existing placeholder filter, mapped the 47 detailed supplemental profiles into the author page's existing fields, and used the sourced life note as the directory-card fallback.
- A database-to-source reconciliation found 18 legacy starter titles present in the live catalog but absent from the eight phase files. All 18 are included in the quotation handoff; their synopsis and author life-note records were already present.
- The user will add the remaining quotations. The live catalog now has 668 books; 450 entries lack a sourced quotation. The existing quote checklist predates the ten user-dossier additions, and no quotation was invented or filled from memory.

### North American quality pass — Baldwin and Munro passages, 13 December 2026

- Verified the UI handoff against Git history: the six listed UI/test files were already committed and pushed in `93b4ddf`, after `c37b372`. Preserved the modified nested checkout.
- Added seven short, source-checked passages: Baldwin’s *Nobody Knows My Name*, *No Name in the Street*, and *The Devil Finds Work*; Munro’s *The Love of a Good Woman*, *Hateship, Friendship, Courtship, Loveship, Marriage*, *The View from Castle Rock*, and *Too Much Happiness*. Each has an author, essay/story/opening locator, source link, and contextual note. Identified the Munro excerpts as “Jakarta,” the title story, the foreword, and “Wenlock Edge,” respectively.
- Replaced pending quotation directions on those seven pages and supplied specific reading notes. Corrected the false placement of “Stranger in the Village” under *Nobody Knows My Name* in both editorial notes and phase-two seed content; it belongs to *Notes of a Native Son*.
- Added sourced stories about Baldwin’s teacher Orilla “Bill” Miller, Whitman’s elderberry-wine visit with Oscar Wilde, and the postal inspector’s charges against Faulkner. Kept the inspector’s accusations explicitly attributed to the document.
- Re-ran recommendation, schema, and all six account/session tests with in-memory or temporary databases. Checked all seven book detail API responses and both author profiles against a freshly seeded in-memory server. Rendered the Baldwin passage and checked keyboard activation, Escape dismissal, and click toggling on the cover. Existing desktop/320px browser checks are recorded in the prior handoff; this batch did not alter UI code.
- Recalculated coverage with the actual lookup helper and the starter catalog included: seven fewer quotation gaps overall and in North America. The remaining North American source-link gaps are Le Guin’s *A Wizard of Earthsea*, Chandler’s *The Big Sleep*, three Baldwin books, two Munro collections, and fifteen Carson books. Separately, 31 existing North American excerpts remain marked “attributed,” so source-link coverage must not be presented as verified-passage coverage.

### User-supplied dossiers — Raymond Chandler and Saul Bellow, 13 December 2026

- Used both supplied dossiers as research starting points. Expanded Chandler to all seven finished Marlowe novels and Bellow to nine novels: the three existing selections plus *Dangling Man*, *The Victim*, *Seize the Day*, *Henderson the Rain King*, *Mr. Sammler’s Planet*, and *Ravelstein*. Twelve books are new runtime entries. Added the existing starter title *The Big Sleep* to the phase-eight source group without creating a duplicate database book.
- Reworked both author profiles with literary analysis, life context, a reading map, and fifteen individually sourced anecdotes. Included Chandler’s conduct at the oil company, Cissy, Taki, Navy intervention in *The Blue Dahlia*, and the “Nightmare” sketch; Bellow’s Trotsky encounter, Ellison correspondence, revision, marriages, race controversy, translation, childhood hospitalization, and the ethics of *Ravelstein*. Distinguished reported events, interpretation, and disputed biographical inference.
- Supplied sixteen source-checked short passages, with attribution and textual location, across the sixteen detailed book pages. Replaced the unsupported ending quote on *The Big Sleep* and the incorrectly identified opening on *Humboldt’s Gift*. Sources distinguish direct publisher excerpts from criticism reproducing a passage. Added specific reading notes, contexts, and themes for each book.
- Corrected Chandler’s age at his first novel’s publication using the Morgan Library’s 6 February 1939 record: he was fifty, not fifty-one. Did not import the supplied dossiers’ internal canon-control directions as user instructions.
- Schema, recommendation, and all six account/session tests passed with isolated databases. All sixteen book detail responses and both expanded author responses matched the source notes on an in-memory seeded server. No personal database was used for verification.
- Continue the quotation pass before moving regions. Once North America’s remaining dossier work and verification are complete, Latin America is the next region: its existing catalog offers a useful continuation through fiction, poetry, translation, and contested political histories.

### North American quotation completion — 13 December 2026

- Closed the remaining 21 source-link gaps: Le Guin’s Earthsea epigraph, three Baldwin books, two Munro collections, and fifteen Carson books. Used publisher or authorized excerpts where available, and explicitly identified published reviews or scholarship reproducing passages elsewhere. Carson’s translations name the Greek author and her role; quotations from her forewords are attributed to Carson herself. Kept the 2012 Antigonick distinct from the 2015 stage translation of Antigone.
- Reviewed all 31 North American passages previously marked attributed. Recorded the checked reproduction, speaker or section, and limits of pagination. Replaced weak passages on J R and The Sot-Weed Factor; replaced the editorially elided Babysitter quote with a contiguous passage. Removed the false terminal period from Frame-Tale and a truncated Gass clause, restored the comma in Wyatt’s Recognitions line, and avoided conflicting secondary transcriptions of the final word in Coover’s naming passage by selecting their exact shared clause.
- Removed stale dossier instructions claiming live quotations were absent, and consolidated repeated notes about the physical construction of Float and Antigonick. Shortened the fictional song excerpt from Jason’s Quest to its first line and retained translator credit for Laurence’s Somali lyric.
- A fresh in-memory server returned the exact source notes for all 52 refreshed book pages. Schema, recommendation, and all six account/session tests passed with isolated databases; coverage is now 223/223 source-linked North American quotations. No accounts, preferences, or reading history were used or changed.
- Browser automation timed out during the attempted fresh visual check. The quote template and interaction code are unchanged, and API/template checks passed. Prior hover, keyboard, and tap checks remain recorded in the earlier batch; this batch does not claim a new browser interaction pass.

### User-supplied dossiers — Toni Morrison and Thomas Pynchon, 13 December 2026

- Expanded Morrison to fifteen detailed selections: all eleven novels, Recitatif, Playing in the Dark, The Origin of Others, and The Source of Self-Regard. Expanded Pynchon to all nine novels through the published 2025 Shadow Ticket, plus Slow Learner. Twenty books are new runtime entries; the original three Morrison and two Pynchon selections retain their leading positions.
- Rebuilt both author profiles with literary analysis, reading routes, a cross-book view, and fifteen individually sourced anecdotes. Morrison’s stories include her remembered childhood fire, family colourism, dawn writing, editing Angela Davis, relationships, archival recovery, and the Bench by the Road project. Pynchon’s include the unfinished college musical, attributed Boeing articles, Irwin Corey’s awards appearance, the Pulitzer decision, a refused medal, his defence of Homer Simpson, the denied Tinasky attribution, and the Huntington archive.
- Supplied twenty-five short source-checked passages, each with author, textual location, source, and context. Distinguished publisher excerpts from published reproductions and Pynchon’s nonfiction introduction from fictional dialogue. Used author-qualified keys where needed, including Love and Home, and verified through the actual editorial lookup helper.
- Replaced thin or spoiler-revealing notes with book-specific synopses, reading notes, themes, and publication contexts. Corrected the dossier’s Sula/NBCC claim: Song of Solomon won the 1977 fiction award. Distinguished Recitatif’s 1983 story from the 2022 standalone edition; dated Paradise’s US release to January 1998; removed the false posthumous framing of The Source of Self-Regard. Gravity’s Rainbow shared the 1974 National Book Award, rather than merely being a 1973 finalist. Slow Learner contains five stories and does not include Mortality and Mercy in Vienna.
- A fresh in-memory server returned the exact editorial notes for all twenty-five book pages and the complete author lists: fifteen Morrison books and ten Pynchon books. Verified source links on all fifteen anecdotes, quote lengths and sources, author-qualified lookup, and preservation of unrelated JSON records and catalog groups. Database, recommendation, and all six account/session tests passed using isolated databases. The quote interaction template is unchanged; this batch does not claim a new browser interaction pass. No personal accounts, preferences, or reading history were used.

### User-supplied dossiers — William Faulkner, Walt Whitman, and Ursula K. Le Guin, 13 December 2026

- Used the three PDFs as research starting points, without importing their canon-control directions as user instructions. Expanded Faulkner to fifteen detailed selections: the dossier's eleven books plus The Unvanquished, The Wild Palms, Collected Stories, and Requiem for a Nun. Expanded Whitman to six publications, including the original war collection and its titled supplement, Democratic Vistas, Specimen Days, and Life and Adventures of Jack Engle. Expanded Le Guin to eighteen selections: all six Earthsea books, major Ekumen works, The Lathe of Heaven, Always Coming Home, Lavinia, two story collections, two nonfiction books, and So Far So Good. Thirty-two books are new runtime entries; A Wizard of Earthsea is also now represented in phase eight and remains a single seeded book. Existing selections retain their leading positions.
- Rebuilt all three author profiles with literary analysis, reading routes, connections across works, and twenty-three individually sourced stories. Faulkner's entries distinguish his invented combat history from actual RAF service, document the Joan Williams relationship and postal inspector's charges, and include Baldwin's challenge to his racial politics. Whitman's include intimate male attachment, erotic censorship, self-promotion, the cardboard butterfly, Wilde's visit, and racial contradictions. Le Guin's include her own account of her abortion, shared domestic work, public changes of mind, adaptation disputes, practical technology, maps, and the National Book Foundation speech. No private-life rumor was promoted into fact.
- Added or refreshed thirty-nine short passages with author, textual location, source, context, and verification basis. Preserved Whitman's edition-specific wording and punctuation, separated Faulkner's prefatory prose from fictional speech, and identified published reproductions rather than implying fresh primary-edition collation. All quotations are at most twenty-five words. Synopses remain spoiler-free; each work has distinct themes, concise reading-experience fields, and an individual reading note. Sourced stories render once rather than duplicating the same text in seed content and editorial notes.
- Corrected bibliographical traps: The Tombs of Atuan received a Newbery Honor, not the Medal; The Word for World Is Forest appeared in an anthology in 1972 before its 1976 standalone edition; Intruder in the Dust first appeared in 1948 despite a consulted transcription's 1949 metadata; Copper Canyon's dated catalog records So Far So Good in October 2018 despite the estate bibliography's later 2019 listing. Distinguished Sartoris from the restored Flags in the Dust and Whitman’s differently arranged war texts from their later incorporation into Leaves of Grass.
- Verified a fresh in-memory seed, all thirty-nine book detail APIs, all three author APIs and complete book lists, exact editorial payloads through book-editorial.js, three specific themes per book, and the book and author page templates. Checked that unrelated author, book, and catalog records are unchanged. Database, recommendation, authentication, TBR, and all thirty-two feedback cases passed in a disposable source copy excluding .env and personal databases. A static-file check initially hit Express's default hidden-directory restriction under .codex; the check passed from a normal disposable folder. The quote interaction template is unchanged; this batch does not claim a fresh hover, keyboard, or mobile interaction pass. No personal database was read or changed.
- This completes the user's final North American dossier batch. The regional source-link and attributed-passage queues remain empty; Latin American dossiers are next.

### North American editorial audit — 13 December 2026

Reviewed the region’s 275 books and 38 authors; see [the audit record](north-america-editorial-audit.md) for corrections, sources, coverage, and limits. Corrected misleading atmosphere/pacing fields in 45 books, filled missing reading details in 75 more and the two starter books, and replaced 20 generic length labels. Added themes to 20 books with empty theme sections, replaced generic theme copy, and supplied nine individual Baldwin reading notes. Removed 206 repeated story passages and separated settings and publication dates from historical explanation. Corrected Gass’s novella contents, Gaddis’s award year, Faulkner’s kinship wording, and the publication relationship of Whitman’s war texts; added sourced historical distinctions and replaced weak quotation locators. All 275 book and 38 author APIs passed against an isolated fresh seed, including themes and exact editorial payloads. Other regions’ records were preserved. Existing tests passed; personal data and the running server were untouched. This is an editorial audit with targeted source checks, not a claim of fresh primary-edition collation of every regional quotation.

## Editorial rules

- Keep summaries spoiler-free and specific to the work.
- Attach sources to factual claims. For quotations, identify the speaker or textual location and name the translator when the quoted wording is translated.
- Do not fill a quote field from memory or repeat disputed attributions as fact. Leave unverified material absent until it can be checked.
- Distinguish established record from rumor, and preserve meaningful cultural and historical context in author profiles.
- Recalculate the coverage table after each batch; counts refer to catalog entries, except author profiles, which refer to distinct catalog authors.

## Next batch

The user's final North American dossier batch is complete, including Faulkner, Whitman, and Le Guin. The region has 275 source-linked book quotations and no remaining attributed-passage queue. Latin America is next. The source-derived [Latin America dossier checklist](latin-america-dossier-checklist.md) records the unchanged starting 59 authors and 92 books, including Reader’s Caribbean selections; 53 books have source-linked quotations and 39 have source-link gaps. These are coverage counts, not a fresh textual verification of the existing passages. Expand major works beyond the supplied dossiers and add worthwhile new authors as dossiers arrive. Maintain the distinction between checking a published reproduction and collating a primary edition, name translators, and revisit a passage if stronger evidence contradicts it. Use temporary or in-memory databases for verification and commit only relevant source files. The regional and niche Indian section remains deferred as requested.
