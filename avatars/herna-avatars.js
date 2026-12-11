/* Kostičkový maskot Penalty Arena: chodí u spodku streamu, honí míč, žongluje a hlásí hlášky */
(function () {
  var CFG = { height: 98, walkSpeed: 70, bottomOffset: 6, speechMin: 6.5, speechExtra: 2.5, speechDuration: 5.5 };
  // {name} = aktuální hráč, {next} = další na řadě; druhá položka = co u toho maskot udělá
  var PHRASES = [
    ["Dělej a dej do toho všechno! {name}, ukaž bombu k tyči!", "chase"],
    ["{name}, choď se rozehřát, za chvíli jdeš na plac!", "chase"],
    ["Pozor! {name}, pusť ten ovladač a začni kmitat!", "wave"],
    ["Góóól! Čistá šibenice, brankář neměl šanci!", "celebrate"],
    ["Sleťte ty nožičky, dneska míč nespadne na zem!", "juggle"],
    ["Další na řadě je {next}. Připrav si kopačky!", "idle"],
    ["Kdo nedá penaltu, platí rundu na baru!", "celebrate"],
    ["Čistej skluz na balón, rozhodčí pouští hru dál!", "chase"],
    ["Kdo říkal, že se po obrazovce nedá šplhat?", "climb"],
    ["Nenápadně. Nikdo mě nevidí. Že ne?", "crawl"],
    ["Pozor dole, letím!", "hop"],
    ["{next}, rozcvička! Zkus mě dohnat!", "sprint"]
  ];
  // Import z „Hlášky na TV“: pouze sloupec Text, bez metadat exportu.
  var TV_PHRASES = [
    "Brankář je jediný hráč, který smí chytat rukama. Ostatní to zkoušeli taky, ale tomu se říká penalta.",
    "Stroj nemá nervy, nemá trému a nemá ani rodinu. Ty máš rukavice a odhodlání. To je férový souboj.",
    "Říká se, že brankáři jsou blázni. Ale kdo jiný by se dobrovolně postavil před kanón na míče?",
    "Tvůj soupeř dnes nespí, nejí a nestěžuje si. Je to stroj. Ukaž mu, že ty jsi lepší model.",
    "Brankář ví, že nula je nejkrásnější číslo. Matematici to tvrdí taky, ale nikdy neskákali do šibenice.",
    "Míč letí rychleji, než stihneš říct „jejda“. Proto brankáři skáčou dřív, než stihnou cokoliv říct.",
    "Lékaři doporučují denně se protáhnout. Brankáři to berou doslova – nejraději ve vzduchu u tyče.",
    "Když ti stroj dá gól, neber to osobně. Neví, jak se jmenuješ. Zatím. Po dnešní směně to vědět bude.",
    "Útočník může minout dvacetkrát a pořád je to útočník. Brankář pustí jeden gól a je z toho titulek.",
    "Rukavice nejsou módní doplněk. I když u Jorge Campose, který si navrhoval vlastní dresy, by se dalo polemizovat.",
    "Brankář nikdy nemá špatný den. Má jen den, kdy měl míč ještě lepší den než on.",
    "Šibenice je pro střelce cíl a pro brankáře vstupenka do sestřihu. Ty si vyber tu lepší roli.",
    "Brankář na tréninku: „Dnes chytím všechno.“ Míč: „Uvidíme.“ Rozhodčí: „Další, prosím.“ A tak pořád dokola.",
    "Útočníci sní o gólech. Brankáři sní o tom, že útočníci budou jen snít a nic víc.",
    "Rozdíl mezi brankářem a kočkou? Kočka vždycky padá na nohy. Brankář padá tam, kde je zrovna míč.",
    "František Plánička měl přezdívku Pražská kočka. Ty zatím máš přezdívku „ten nový“. Pracuj na tom.",
    "Brankářské pravidlo číslo jedna: míč je tvůj kamarád. Pravidlo číslo dvě: i kamarádi občas zradí.",
    "Když skočíš na špatnou stranu, říká se tomu „klamání soupeře“. Hlavně to tak řekni nahlas a sebevědomě.",
    "Tyčka je brankářův nejlepší spoluhráč. Nikdy se nehádá, nikdy nestřídá a občas sama zachrání zápas.",
    "Stroj neumí blafovat. Ty ano. Zatím to vypadá na vedení jedna nula pro lidstvo.",
    "Panenka dloubl penaltu doprostřed a od té doby brankáři po celém světě v noci kontrolují střed brány.",
    "Nejhorší zvuk pro brankáře? Šustění sítě. Nejlepší? Ticho po zákroku, a pak potlesk celého studia.",
    "Každý brankář má dva stavy: „chytám všechno“ a „to byla neudržitelná rána“. Mezi nimi je káva.",
    "Brankáři nepotřebují horoskop. Stačí jim vědět, jestli střelec kope pravou, nebo levou nohou.",
    "Chceš vypadat jako profík? Po zákroku se netvař překvapeně. Tvař se, že přesně tohle byl tvůj plán.",
    "Brankář bez rukavic je jako kuchař bez vařečky. Zvládne to, ale bude to bolet a bude to vidět.",
    "Míč se nedá podplatit a stroj se nedá vyprovokovat. Zbývá jediná taktika, která vždycky funguje: chytit to.",
    "Brankářská jóga má tři pozice: letící orel, chycená šibenice a „jak jsem se zase ocitl v síti“.",
    "Higuita předvedl ve Wembley štíra. Ty to zkoušet nemusíš – rozhodčí i fyzioterapeut ti budou vděční.",
    "Pravda o brankářích: v rukou mají míč, v hlavě klid a na kolenou sbírku modřin.",
    "Gól je jen chvilková chyba vesmíru. Tvým úkolem je ten vesmír opravovat. Každou minutu znovu.",
    "Kdo tvrdí, že brankáři neumí střílet, nezná Rogéria Ceniho. Ten nastřílel víc gólů než spousta útočníků.",
    "Brankář si nikdy nestěžuje na počasí. Míč je mokrý pro všechny, jen on ho ale musí udržet.",
    "Statistici počítají procenta, brankáři počítají modřiny. Obojí roste s dobře odvedenou prací.",
    "Každá penalta je rande naslepo. Nevíš, kam půjde, ale rozhodnout se musíš dřív, než vůbec přijde.",
    "Chycený míč je trofej. Puštěný míč je lekce. Míč vyražený rovnou do kamery je meme.",
    "Nejlepší brankář na světě? Ten, který právě teď stojí v bráně a zatím nedostal gól. Třeba ty.",
    "Brankáři mají zvláštní dar: dokážou spadnout na zem a vypadat přitom naprosto hrdinsky.",
    "Kdyby zákroky byly kalorie, byl bys po dnešní směně na nule. A to je u brankáře kompliment.",
    "Říká se, že nejlepší obrana je útok. Brankáři se tomu jen smějí a dál v klidu chytají.",
    "Střelec si vybírá roh, brankář si vybírá směr skoku. A stroj? Ten si nevybírá nic. Jen střílí.",
    "Brankář neprohrává. Brankář jen sbírá data pro svůj příští skvělý zákrok. Dneska jich nasbírá spoustu.",
    "Brankářský trénink: tisíc skoků, sto pádů a jedna otázka – proč jsem vlastně nešel hrát do útoku?",
    "Útočník slaví, když se něco stane. Brankář slaví, když se nestane vůbec nic. Krásná práce.",
    "V bráně platí jednoduchá rovnice: čím víc se zašpiníš, tím čistší bude tvoje konto.",
    "Brankáři nechodí na kolotoče. Mají vlastní atrakci a jmenuje se pokutové území.",
    "Kdo vymyslel penaltu? Brankář William McCrum. Ano, způsobil si to sám. Brankáři jsou prostě zvláštní lidé.",
    "Brankář je člověk, který si dobrovolně vybral práci, kde se po něm střílí. A ještě se u toho usmívá.",
    "Když ti někdo řekne, že jsi zeď, je to kompliment. Když ti řekne, že jsi plot, máš v sobě díry.",
    "Stroj umí trefit stejné místo stokrát po sobě. Ty umíš stokrát po sobě říct: „Dneska ne, kamaráde.“",
    "Bez brankáře by byl fotbal jen obyčejná střelnice. S tebou v bráně je z toho pořádné představení.",
    "Brankář má dvě kamarádky – levou a pravou tyč. A jednoho nepřítele: všechno to místo mezi nimi.",
    "Nejrychlejší věc na světě je světlo. Hned za ním je brankář, který vidí míč mířit do šibenice.",
    "Kamera tě sleduje, rozhodčí tě sleduje, stroj na tebe míří. Jen míč tě nesleduje – ten tě rovnou hledá.",
    "Nejtěžší na brankářské práci není chytit penaltu. Nejtěžší je po směně vyprat dres do původní barvy.",
    "Útočník potřebuje štěstí jednou za zápas. Brankář pořád. Proto trénuje tak, aby ho nepotřeboval.",
    "Brankář, který chytá penalty, je hrdina. Brankář, který je i sám kope, je José Luis Chilavert.",
    "Brankářská logika: kdo nechytá, ten nic nepustí. Kdo chytá, ten občas pustí. Tak chytej, ať je co pouštět.",
    "Kdyby se góly počítaly obráceně, byl bys v téhle lize nejlepší střelec široko daleko.",
    "Brankáři se nenarodili, aby padali. Narodili se, aby padali přesně tím správným směrem.",
    "Míč letí obrovskou rychlostí, ale tvůj úsměv po zákroku je ještě rychlejší. Ukaž nám ho.",
    "Sebevědomí brankáře: stát v bráně široké přes sedm metrů a tvrdit, že je vlastně docela malá.",
    "Brankář, který nemůže usnout, nepočítá ovečky. Počítá zákroky. A pak usne spokojený jako miminko.",
    "Každý tým má jedenáct hráčů. Deset z nich běhá a jeden přemýšlí. Hádej, který to je.",
    "Brankářova největší noční můra? Dloubák. Druhá největší? Kamarád, který ho u toho natočil.",
    "Když stroj vystřelí a ty chytíš, technici smutně kroutí hlavou a diváci jásají. Udělej radost divákům.",
    "V pokutovém území platí jediný zákon: co je jednou tvoje, to už nikdy nepouštíš.",
    "Brankář nikdy nelže. Jen občas tvrdí, že na ten míč „skoro dosáhl“. Asi o půl metru.",
    "Říkají ti jednička, a přitom sbíráš nuly. Matematika v bráně prostě funguje úplně po svém.",
    "Neber si to osobně, když míč skončí v síti. Míč to taky neplánoval. Asi.",
    "Jak nejlépe naštvat stroj? Chytit pět ran za sebou. Jak naštvat technika? Chytit jich šest.",
    "Brankáři se nepotí. To jen jejich rukavice pláčou štěstím po každém povedeném zákroku.",
    "Když se ti nedaří, vzpomeň si na Panenku. Sepp Maier na něj vzpomíná dodnes, a to ještě víc.",
    "Brankářský lifehack: když nevíš, kam skočit, skoč s jistotou. Na záznamu budeš aspoň vypadat skvěle.",
    "Míč je kulatý, brána je hranatá a brankář je ten, kdo mezi nimi dělá pořádek.",
    "Fotbalové přísloví po brankářsku: kdo jinému jámu kopá, toho brankář stejně chytí.",
    "Brankář nemusí být nejvyšší na hřišti. Jorge Campos to dokázal pod sto osmdesát centimetrů a v dresu všech barev.",
    "Není to pád. Je to kontrolované přistání s míčem v rukou. Prosím, zapiš si to takhle.",
    "Na brankáře se střílí, křičí a hází se mu míče. A on z toho má radost. Psychologové to stále zkoumají.",
    "Nejlepší pocit na světě? Když míč zaduní do rukavic a ty víš, že už tam zůstane.",
    "Spoluhráči ti přihrávají, soupeři na tebe střílejí. Ty jediný máš ale pořád něco pevně v rukou.",
    "Když se stroj zasekne, hrdinou je technik. Když se nezasekne, hrdinou jsi dneska ty.",
    "Kdyby rukavice uměly mluvit, nejčastěji by říkaly „Mám ho!“ A občas tiše: „Prosím, už nás vyper.“",
    "Stroj nemá kolena, takže si nemůže stěžovat, že ho bolí. Ty si taky nestěžuj a chytej.",
    "Ve fotbale se říká, že tyčka gól nedá. Tvým úkolem je zajistit, aby ho nedal ani nikdo jiný.",
    "Brankář po směně: dres špinavý, kolena odřená, úsměv úplně čistý. Přesně tohle je správné pořadí.",
    "Každý zákrok je malý film. Ty jsi v něm režisér, kaskadér i hlavní hrdina zároveň.",
    "Když míč přelétne branku, neděkuj štěstí. Tvař se, že jsi ho tam poslal pohledem.",
    "Brankář se nikdy nenudí. I když zrovna nic nechytá, chytá aspoň pozornost všech diváků.",
    "Fotbal je jednoduchá hra: dvaadvacet hráčů běhá za míčem a brankář je ten, kdo ho konečně zastaví.",
    "Brankáři mají rádi čistá konta, čisté dresy a čisté hlavy. Dvě z těch tří věcí se dají dodržet.",
    "Útočníci mají kopačky za tisíce. Brankář má rukavice, odvahu a pověst blázna. Vyplatí se to.",
    "Střelec má na rozmyšlenou celý rozběh. Ty máš na rozmyšlenou zhruba půl vteřiny. Kdo je tady profík?",
    "Stroj střílí, ty chytáš, rozhodčí počítá. Dokonalá pracovní porada, kde nikdo nemluví zbytečně.",
    "Gólmani jsou jako dobrý zámek: nikdo si jich nevšimne, dokud nefungují. Ty dnes funguj na sto procent.",
    "Kdo chytá, ten nekrade. Kdo pustí, ten se poučí. Kdo se u toho směje, ten je brankář.",
    "Říká se „chytit příležitost za pačesy“. Brankáři to umí doslova, jen místo pačesů chytají míč.",
    "Brankářova rodina se nikdy neptá, jak bylo v práci. Stačí jim podívat se na jeho kolena.",
    "Lidé platí za adrenalinové zážitky. Brankáři je mají v pracovní náplni a ještě za ně dostanou zaplaceno.",
    "Brankáři mají jedinou práci, při které je pád do bláta považován za profesní úspěch. Hlavně když máš míč.",
    "Rogério Ceni dal jako brankář 131 gólů, nejvíc v historii. Až uslyšíš, že brankáři neumí střílet, vzpomeň si na něj.",
    "Ceni proměnil ve své kariéře 69 penalt a 59 přímých kopů. Brankář, kterého se báli i ostatní brankáři.",
    "V sezoně 2005 vstřelil Rogério Ceni 21 gólů. Je to brankářský rekord jedné sezony, zapsaný v Guinnessově knize.",
    "Rogério Ceni odehrál celou kariéru za jediný klub, São Paulo – přes 1 200 zápasů. Věrnost, která nemá obdoby.",
    "Ceni v roce 2013 překonal Pelého 1 116 zápasů za Santos. Brankář předběhl krále fotbalu v počtu zápasů za jeden klub.",
    "José Luis Chilavert nastřílel 67 gólů, z toho osm za reprezentaci Paraguaye. Brankářský rekord v mezistátních zápasech.",
    "Chilavert jako první brankář v historii vstřelil hattrick – tři góly v jednom zápase, všechny z penalt.",
    "Mexičan Jorge Campos si sám navrhoval své křiklavé dresy. Na MS 1994 v USA svítil v bráně jako duha.",
    "Jorge Campos měřil pod 180 cm, a přesto patřil k nejlepším brankářům světa. Výška není všechno, reflexy ano.",
    "René Higuita předvedl svůj štíří kop 6. září 1995 ve Wembley proti Anglii. Rozhodčí přitom už pískal ofsajd.",
    "René Higuita, přezdívaný El Loco, dal za 24 let kariéry ve 12 klubech přes 40 gólů. Šílenec s rukavicemi.",
    "Higuita ukončil kariéru až v roce 2010, ve 44 letech. Vydržel déle, než mnoho útočníků vydrží v jednom klubu.",
    "Bulharský brankář Dimitar Ivankov nastřílel v letech 1996–2011 celkem 42 gólů. Penaltový specialista na obou koncích hřiště.",
    "Peter Schmeichel dal během kariéry 13 gólů a byl prvním brankářem Premier League se stovkou čistých kont.",
    "Gianluigi Buffon odehrál za Itálii 176 zápasů. Žádný brankář v historii nemá za reprezentaci víc startů.",
    "Buffon debutoval v Serii A za Parmu v sedmnácti letech, 19. listopadu 1995 proti AC Milán.",
    "Buffon má rekordních 657 zápasů v Serii A. Maldiniho rekord překonal 648. zápasem v turínském derby.",
    "Gianluigi Buffon nedostal v Serii A gól celých 974 minut v řadě. To je přes deset zápasů bez inkasovaného gólu.",
    "Buffon udržel dvakrát 21 čistých kont v jedné sezoně Serie A. Rekord, který se snaží napodobit celá Itálie.",
    "Buffon byl nominován na rekordních pět mistrovství světa: 1998, 2002, 2006, 2010 a 2014.",
    "Na MS 2006 udržel Buffon pět čistých kont, získal titul mistra světa i cenu Lva Jašina pro nejlepšího brankáře.",
    "V roce 2006 skončil Buffon druhý v anketě Zlatý míč, hned za spoluhráčem Fabiem Cannavarem.",
    "Juventus koupil Buffona v roce 2001 za 100 miliard lir. Tehdy nejdražší brankář historie.",
    "Buffon debutoval za Itálii v devatenácti letech v baráži o MS proti Rusku, když vystřídal zraněného Pagliucu.",
    "Podle RSSSF má Gianluigi Buffon na profesionální úrovni 515 čistých kont. Nejvíc ze všech brankářů historie.",
    "Buffon odehrál přes 1 100 profesionálních zápasů. Kdyby každý trval jen minutu, i tak by to byla pořádná směna.",
    "Brazilec Fabio má na kontě přes 512 čistých kont a v roce 2025 stále chytal. Stáří je jen číslo.",
    "Dino Zoff vyhrál mistrovství světa 1982 jako kapitán ve věku 40 let a 133 dní. Nejstarší mistr světa všech dob.",
    "Dino Zoff neinkasoval v reprezentaci 1 142 minut v letech 1972–1974. Sérii ukončil až Haiťan Emmanuel Sanon na MS 1974.",
    "Zoff je jediný Ital, který vyhrál mistrovství Evropy i světa. Mezi oběma tituly uběhlo celých 14 let.",
    "Na EURO 1980 Zoff nedostal gól celý turnaj, dokud ho v zápase o 3. místo nepřekonal dalekonosnou ránou Čechoslovák Ladislav Jurkemík.",
    "V roce 1973 skončil Dino Zoff druhý v anketě Zlatý míč, hned za Johanem Cruyffem.",
    "Dino Zoff odehrál 570 zápasů v Serii A a hrál do 41 let. Důkaz, že brankáři zrají jako víno.",
    "Zoff nastoupil do finále Poháru mistrů 1983 ve věku 41 let a 86 dní. V té době rekord soutěže.",
    "Lev Jašin je jediný brankář, který kdy vyhrál Zlatý míč. Stalo se to v roce 1963 a dodnes to nikdo nezopakoval.",
    "Podle FIFA chytil Lev Jašin během kariéry přes 150 penalt. Žádný jiný brankář se k tomu ani nepřiblížil.",
    "Lev Jašin udržel přes 270 čistých kont. Říkali mu Černý pavouk, protože to vypadalo, že má osm rukou.",
    "Jašinův slavný „černý“ dres byl ve skutečnosti velmi tmavě modrý. Legenda tedy byla trochu modrá.",
    "Lev Jašin měl přezdívky Černý pavouk, Černý panter i Černá chobotnice. Každá znamenala totéž: tady gól nedáš.",
    "Jašin vyhrál olympijské zlato 1956 a první mistrovství Evropy v roce 1960. Sbírka, kterou by chtěl každý.",
    "Na Jašinovo rozlučkové utkání přišlo přes 100 000 fanoušků. Hráli i Pelé, Beckenbauer a Eusébio.",
    "Když Jašin dostal gól z penalty, často střelci pogratuloval. Eusébia po proměněné penaltě dokonce objal.",
    "Lev Jašin hrával v bráně v látkové čepici cihlové barvy. Styl, sebevědomí a nula na tabuli.",
    "Jašin chytal do 41 let a za kariéru získal Leninův řád, nejvyšší civilní vyznamenání SSSR.",
    "Oliver Kahn je jediný brankář, který na mistrovství světa získal Zlatý míč pro nejlepšího hráče turnaje. Bylo to v roce 2002.",
    "Oliver Kahn byl čtyřikrát po sobě vyhlášen nejlepším klubovým brankářem UEFA, v letech 1999 až 2002.",
    "Kahn odehrál za Německo 86 zápasů a s Bayernem vyhrál osm titulů v Bundeslize a Ligu mistrů.",
    "Manuel Neuer má nejvíc čistých kont v historii Bundesligy. Pořád přidává další.",
    "Manuel Neuer oslavil 27. března 2026 čtyřicátiny. A pořád chytá na nejvyšší úrovni.",
    "Manuel Neuer nevynalezl roli brankáře-libera, ale podle mnohých ji hraje nejlépe v historii.",
    "Petr Čech drží rekord Premier League: 202 čistých kont ve 443 zápasech. Nikdo jiný nemá ani dvě stě.",
    "Ve své první sezoně v Anglii 2004/05 udržel Petr Čech rekordních 24 čistých kont a Chelsea inkasovala jen 15 gólů.",
    "Petr Čech je jediný brankář, který vyhrál Zlatou rukavici Premier League se dvěma různými kluby. Celkem čtyřikrát.",
    "Petr Čech dosáhl 100 čistých kont v Premier League za pouhých 180 zápasů. Nikdo to nezvládl rychleji.",
    "Petr Čech byl první brankář Premier League, který neinkasoval přes 1 000 minut. Jeho série měla 1 025 minut.",
    "V Premier League dostával Petr Čech gól v průměru jednou za 108 minut. Nejlepší poměr mezi brankáři s 200+ zápasy.",
    "Za Chelsea udržel Petr Čech celkem 228 čistých kont. Klubový rekord, který jen tak nepadne.",
    "Petr Čech začínal s fotbalem v sedmi letech ve Škodě Plzeň. Každá legenda někde začíná.",
    "Než si Petra Čecha všimla Sparta, chytal v Chmelu Blšany. Cesta do Premier League vedla přes chmelnice.",
    "V české lize neinkasoval Petr Čech rekordních 855 minut. Národní rekord, který dlouho nikdo nepřekonal.",
    "V prvních deseti zápasech Premier League udržel Petr Čech osm čistých kont a dostal jen dva góly.",
    "Petr Čech po fotbale nepřestal chytat. Stal se brankářem v ledním hokeji. Brankář zůstane brankářem.",
    "Petr Čech byl v roce 2023 uveden do Síně slávy Premier League. Rozhodovali o tom i fanoušci v hlasování.",
    "Edwin van der Sar v sezoně 2008/09 neinkasoval v lize 1 311 minut. Světový rekord v jedné sezoně.",
    "Edwin van der Sar vyhrál Ligu mistrů s Ajaxem i s Manchesterem United – s odstupem celých 13 let.",
    "Van der Sar měří 198 cm a odehrál za Nizozemsko 130 zápasů. Dlouho to byl národní rekord.",
    "Edwin van der Sar jednou proměnil penaltu za Ajax a dovršil tím výhru 8:1. Brankář jako exekutor.",
    "Belgičan Dany Verlinden neinkasoval v lize 1 390 minut. Evropský rekord, na který Van der Sar ztratil 79 minut.",
    "Chris Woods za Rangers neinkasoval 1 196 minut, tedy skoro dvacet hodin čistého fotbalu.",
    "Peter Shilton odehrál 1 390 profesionálních zápasů a 125 zápasů za Anglii. Obojí jsou rekordy.",
    "Peter Shilton debutoval v nejvyšší soutěži v šestnácti letech za Leicester a odehrál v ní 849 zápasů.",
    "František Plánička se narodil v roce 1904 na Žižkově a celou kariéru chytal za Slavii Praha.",
    "František Plánička byl kapitánem Československa ve finále MS 1934. Před výkopem si podal ruku s italským brankářem Combim.",
    "Na MS 1938 chytal Plánička proti Brazílii se zlomenou rukou. Odvaha, která se do statistik nevejde.",
    "František Plánička měřil jen 172 cm. Přezdívali mu Pražská kočka kvůli bleskovým reflexům.",
    "Plánička byl vyhlášen nejlepším brankářem MS 1938. S Ricardem Zamorou soupeřil o titul nejlepšího brankáře Evropy.",
    "V anketě o nejlepšího českého fotbalistu 20. století skončil Plánička čtvrtý, hned za Ivo Viktorem, Bicanem a Masopustem.",
    "Ivo Viktor skončil v roce 1976 třetí v anketě Zlatý míč. Brankář na stupních vítězů mezi nejlepšími hráči Evropy.",
    "Ivo Viktor byl pětkrát vyhlášen nejlepším fotbalistou Československa. Rekord, který platí dodnes.",
    "Ivo Viktor chytal ve finále EURO 1976, kdy Československo porazilo Západní Německo na penalty.",
    "Emiliano Martínez ve 123. minutě finále MS 2022 zneškodnil Kolo Muaniho a pak chytil penaltu Comanovi.",
    "Emiliano Martínez získal na MS 2022 Zlatou rukavici jako první Argentinec od Ubalda Fillola v roce 1978.",
    "Dominik Livaković chytil na MS 2022 v jednom rozstřelu tři penalty Japonska. Vyrovnal tím rekord šampionátů.",
    "Rekord MS v počtu chycených penalt v rozstřelech je čtyři. Drží ho Schumacher, Goycochea, Subašić a Livaković.",
    "Portugalec Ricardo chytil v rozstřelu na MS 2006 tři penalty Anglie. Angličané to nesou dodnes.",
    "Harry Gregg při letecké havárii v Mnichově 1958 vytáhl z hořícího letadla spoluhráče včetně Bobbyho Charltona.",
    "Jimmy Glass gólem v nastavení 8. května 1999 zachránil Carlisle před sestupem. Brankář jako spasitel.",
    "Polský brankář Gikiewicz vyrovnal v roce 2018 za Union Berlín. Union pak skončil o bod před Hamburkem.",
    "Alberto Brignoli v prosinci 2017 vstřelil gól Milánu hlavičkou v nastavení. Benevento tak získalo první bod v Serii A.",
    "Alisson Becker rozhodl hlavičkou v nastavení zápas Liverpoolu proti West Bromu. Brankář, který umí i do vápna soupeře.",
    "David James drží rekord Premier League v počtu inkasovaných gólů – 665. I to je důkaz, jak dlouho chytal nahoře.",
    "Rumun Helmuth Duckadam chytil ve finále PMEZ 1986 za Steauu Bukurešť v rozstřelu všechny čtyři penalty Barcelony.",
    "Gordon Banks na MS 1970 vytáhl hlavičku Pelého, které se dodnes říká zákrok století.",
    "IFFHS vyhlásila Dina Zoffa třetím nejlepším brankářem 20. století, hned po Lvu Jašinovi a Gordonu Banksovi.",
    "Paraguayec Chilavert udržel za reprezentaci 30 čistých kont v 74 zápasech. A k tomu dal osm gólů.",
    "Ceni udržel čisté konto ve finále MS klubů 2005, kdy São Paulo porazilo Liverpool 1:0.",
    "Kahn začínal jako junior v Karlsruhe už v roce 1975. Ligový debut si odbyl porážkou 0:4.",
    "Víctor Valdés, legenda Barcelony, popsal chytání v dětství jako „neustálé utrpení“. A stejně z něj byl šampion.",
    "Edwin van der Sar se stal nejstarším hráčem, který vyhrál Premier League. Zkušenost se v bráně vyplácí.",
    "Holandský rekordman Van der Sar odehrál 38 reprezentačních zápasů v řadě, aniž by jeden vynechal.",
    "„Radost z toho, že Gagarin letí vesmírem, předčí jen radost z dobře chycené penalty.“ – Lev Jašin",
    "„Jaký je to brankář, kterého netrápí gól, který dostal?“ – Lev Jašin, jediný brankář se Zlatým míčem",
    "„Nejsem nejlepší brankář na světě. Tím je Vladimir Beara.“ – Lev Jašin, skromný i po Zlatém míči",
    "„Jako brankář musíš být velmi zvláštní člověk, jinak to nezvládneš.“ – Gianluigi Buffon, 176 zápasů za Itálii",
    "„Začneš si uvědomovat, kolik hloupostí se o brankářích říká a píše.“ – Gianluigi Buffon o kritice bez zkušeností",
    "„Líbil se mi jeho přístup – spousta energie a sebevědomí.“ – Gianluigi Buffon o prvním dojmu z Manuela Neuera",
    "„Zoff bránil svou branku s absolutní důsledností. Je to skutečná legenda.“ – Gianluigi Buffon o Dinu Zoffovi",
    "„Weiter, immer weiter!“ – Dál, pořád dál! Slavné heslo Olivera Kahna, které platí i pro každou další ránu.",
    "„Brankáři potřebují špetku šílenství.“ – Oliver Kahn. Pokud ji máš, jsi na správném místě.",
    "„Brankář hraje na psychologickém postu, pracuje hlavně s hlavou.“ – Oliver Kahn, Zlatý míč MS 2002",
    "„Velké zápasy na velké scéně se často rozhodují vzadu.“ – Oliver Kahn. Tedy u tebe.",
    "„Nikdy jsem se neviděl v roli oběti.“ – Oliver Kahn. Ani ty se tak neviď, když míč skončí v síti.",
    "„Když hraji, soustředím se na to, abych podal to nejlepší.“ – Oliver Kahn. Jednoduchý recept, těžké provedení.",
    "„Niemals aufgeben! Immer weitermachen!“ – Nikdy se nevzdávej, pokračuj dál! Oliver Kahn, poslední kolo Bundesligy 2001.",
    "„Brankář vždycky začíná znovu od nuly, i když prohráváte 0:2. Je to čistě mentální věc.“ – Manuel Neuer",
    "„Máma pořád vytahovala šicí soupravu kvůli děrám v mých tréninkových kalhotách.“ – Manuel Neuer o začátcích v bráně",
    "„Že jsem nejlepší brankář světa, se občas napsalo. Sám bych to nikdy neřekl.“ – Manuel Neuer",
    "„Divák si nepamatuje, že brankář dělá těžké zákroky s velkým rizikem.“ – Manuel Neuer. My si to pamatujeme.",
    "„Jsem a zůstávám brankářem, ale snažím se pomáhat obráncům a číst nebezpečí dopředu.“ – Manuel Neuer",
    "„Všechno, co mám, jsem získal dřinou. Hrál jsem do 41, protože se dá vždycky něco zlepšit.“ – Dino Zoff",
    "„Bylo to moje místo na světě, které jsem chránil a které chránilo mě.“ – Dino Zoff o své bráně",
    "„Dino byl v roce 1982 nejdůležitějším hráčem Itálie. Byl příkladem pro nás všechny.“ – Paolo Rossi o Zoffovi",
    "„Byl to trik, který dostal Kolumbii i mě na mapu.“ – René Higuita o svém slavném štířím kopu",
    "„Dnešní brankář neriskuje tak jako já, je to jednodušší hráč.“ – René Higuita, přezdívaný El Loco",
    "„Chtěl jsem, aby mě míč trefil do obličeje. Zavřel jsem oči a řekl si: tref mě.“ – Emiliano Martínez",
    "„Tohle je okamžik, o kterém jsem vždycky snil.“ – Emiliano Martínez po finále MS 2022. Sni velké sny i ty.",
    "„Kahn, Schmeichel a Van der Sar mě inspirovali. Pak se objevil Buffon a všechno změnil.“ – Petr Čech",
    "„Gigi byl na tréninku vždycky první.“ – Pavel Nedvěd o Buffonovi. Legendy se rodí na tréninku.",
    "„Byl to největší brankář v historii a zdaleka nejlepší na penalty.“ – Eusébio o Lvu Jašinovi",
    "„Jašin hraje fotbal lépe než já.“ – Sandro Mazzola poté, co mu Jašin chytil penaltu",
    "„Neuer je jeden z nejlepších brankářů v historii.“ – Pep Guardiola. Pochvala, kterou si zaslouží každý poctivý dříč.",
    "„Na penalty jsem měl jednoduchý systém: vždycky jsem sledoval brankáře.“ – Thomas Müller. Ty sleduj míč.",
    "„Někteří si myslí, že fotbal je otázka života a smrti. Ujišťuji vás, že je to mnohem vážnější.“ – Bill Shankly",
    "„Když jsi první, jsi první. Když jsi druhý, nejsi nic.“ – Bill Shankly, legendární trenér Liverpoolu",
    "„Rozdrtili jsme je nula nula.“ – Bill Shankly. Přesně takhle vypadá brankářská verze vítězství.",
    "„Já hráče nikdy nevyřazuji. Já jen dělám změny.“ – Bill Shankly, mistr diplomacie i rotace",
    "„Chci tým tak neporazitelný, že by na nás museli poslat mužstvo z Marsu.“ – Bill Shankly",
    "„Kdyby Everton hrál na konci mé zahrady, zatáhl bych závěsy.“ – Bill Shankly. Rivalita má i vtipnou stránku.",
    "„Hrát fotbal je jednoduché, ale hrát jednoduchý fotbal je to nejtěžší, co existuje.“ – Johan Cruyff",
    "„Nejtěžší na snadném zápase je přimět slabého soupeře hrát špatný fotbal.“ – Johan Cruyff",
    "„V Madridu jsou samé hvězdy. Potřebuješ ale někoho, kdo nosí vodu ke studni.“ – Johan Cruyff",
    "„Žádný jednotlivec nevyhraje zápas sám.“ – Pelé. I brankář potřebuje tým, ale tým potřebuje hlavně brankáře.",
    "„Úspěch není náhoda. Je to dřina, vytrvalost, učení, oběti a hlavně láska k tomu, co děláš.“ – Pelé",
    "„Čím těžší vítězství, tím větší radost z něj.“ – Pelé. Proto je chycená šibenice tak sladká.",
    "„Švédský styl? Ne. Jugoslávský? Ani náhodou. Musí to být styl Zlatan.“ – Zlatan Ibrahimović. Najdi svůj styl.",
    "„Nula nula je velké skóre.“ – Ron Atkinson. Každý brankář s ním souhlasí všemi deseti.",
    "„Nevadilo by mi, kdybychom prohráli každý zápas, pokud vyhrajeme ligu.“ – Mark Viduka. Fotbalová logika.",
    "„Lukić chytil nohou, což je součást brankářovy ruky.“ – komentátor Barry Davies. Anatomie po fotbalovsku.",
    "„Anglie má šanci vyhrát, ale ne na penalty.“ – Lothar Matthäus. Penalty jsou zkrátka věda.",
    "„Atlet nemůže běžet s penězi v kapse. Musí běžet s nadějí v srdci a sny v hlavě.“ – Emil Zátopek",
    "„Žádný zápas nesmíte vzdát. A to ani když zrovna prohráváte.“ – Jaromír Jágr",
    "„Moment vítězství je příliš krátký na to, abychom žili pouze pro něj.“ – Martina Navrátilová",
    "„Mám dobrý pocit, ale snažím se být co nejméně v euforii, abych pak nebyl frustrován.“ – Karel Brückner",
    "„Slavím jenom kulatá výročí, a to je padesát a sto.“ – Karel Brückner. Ty slav každý chycený míč.",
    "„Střídání kolikrát nic neřeší.“ – Karel Brückner. Někdy pomůže jen zůstat v bráně a makat.",
    "„Selhal jsem znovu a znovu a znovu. A právě proto uspívám.“ – Michael Jordan",
    "„Talent vyhrává zápasy, ale týmová práce a inteligence vyhrávají šampionáty.“ – Michael Jordan",
    "„Musíš od sebe čekat velké věci dřív, než je dokážeš.“ – Michael Jordan. Věř si ještě před ránou.",
    "„Když narazíš na zeď, neotáčej se. Vymysli, jak ji přelézt, prorazit nebo obejít.“ – Michael Jordan",
    "„Nebojte se selhání. Bojte se toho, že to nezkusíte.“ – Michael Jordan. Skoč, i když si nejsi jistý.",
    "„Neunavují tě hory před tebou, ale kamínek v botě.“ – Muhammad Ali. Vyřeš drobnosti a hory zdoláš.",
    "„Život je z deseti procent to, co se vám stane, a z devadesáti, jak na to reagujete.“ – Lou Holtz",
    "„Je těžké porazit někoho, kdo se nikdy nevzdává.“ – Babe Ruth. Buď v bráně přesně takový.",
    "„Nevěřím na limity.“ – Usain Bolt, nejrychlejší muž planety. Ani tvoje reflexy žádné limity nemají.",
    "„Nikdy nehraješ proti soupeři. Hraješ proti sobě a svým nejvyšším nárokům.“ – Arthur Ashe",
    "„Nikdy nesvěšuj hlavu. Nikdy to nevzdávej. Najdi jinou cestu.“ – Satchel Paige. Platí i po puštěném gólu.",
    "„Nejde o to, jestli tě srazí k zemi. Jde o to, jestli vstaneš.“ – Vince Lombardi. Brankáři vstávají pořád.",
    "„Nedovol, aby to, co nezvládneš, překáželo tomu, co zvládneš.“ – John Wooden, legendární basketbalový trenér",
    "„Dřina porazí talent, když talent nedře.“ – Tim Notke. V bráně platí dvojnásob.",
    "„Dobré není dost dobré, když čekáš něco lepšího.“ – Vin Scully. Po dobrém zákroku přijde ještě lepší.",
    "„Když moc neinvestuješ, prohra moc nebolí a výhra moc nevzrušuje.“ – Dick Vermeil. Dej do toho všechno.",
    "„Začínal jsem brzy a končil pozdě, den za dnem. Trvalo mi sedmnáct let stát se hvězdou přes noc.“ – Lionel Messi",
    "„Síla týmu je v každém jednotlivci. Síla jednotlivce je tým.“ – Phil Jackson. Brankář je poslední, ale ne sám.",
    "„Narodil ses, abys byl hráčem. Patříš sem. Tenhle okamžik je tvůj.“ – Herb Brooks. Tahle rána je tvoje.",
    "„Před startem jsem se naučil myslet na jiné věci, třeba na videohry. Pomáhá mi to zklidnit se.“ – Bode Miller",
    "„Když jsi v něčem nejlepší, nechceš to vzdát.“ – Roger Federer. Najdi v bráně to, v čem jsi nejlepší ty.",
    "„Fotbal je jednoduchá hra. Dvaadvacet mužů honí míč a nakonec vždycky vyhrají Němci.“ – Gary Lineker",
    "„Netrefíš sto procent střel, které nevystřelíš.“ – Wayne Gretzky. Brankář netrefí žádný míč, na který neskočí.",
    "„Čím víc trénuji, tím víc mám štěstí.“ – Gary Player. Štěstí v bráně se dá natrénovat.",
    "„Když nemůžeš, tak přidej.“ – Emil Zátopek. Nejkratší český návod na každou těžkou směnu.",
    "„Ryba plave, pták létá, člověk běhá.“ – Emil Zátopek. A brankář? Ten létá i padá zároveň.",
    "„Každá nevýhoda má svou výhodu.“ – Johan Cruyff. I puštěný gól tě něco naučí.",
    "„Penalta je zbabělý způsob, jak dát gól.“ – připisováno Pelému. Brankáři s ním souhlasí naprosto vášnivě.",
    "„Tlak je pracovat v dole. Tlak je nemít práci. Tlak není hrát fotbal.“ – Bill Shankly",
    "„Když racci následují trawler, je to proto, že si myslí, že do moře budou házet sardinky.“ – Eric Cantona",
    "„Musíme z pochybovačů udělat věřící.“ – Jürgen Klopp při příchodu do Liverpoolu. Přesvědč je i ty.",
    "„Myslím, že jsem výjimečný.“ – José Mourinho. Trochu sebevědomí v bráně nikdy neuškodí.",
    "„Nenáviděl jsem každou minutu tréninku, ale říkal jsem si: vydrž teď a žij zbytek života jako šampion.“ – Muhammad Ali",
    "„Talent bez tvrdé práce není nic.“ – Cristiano Ronaldo. Rukavice se samy neobléknou.",
    "„Pády jsou součástí života. Vstát znovu je život sám.“ – připisováno Ayrtonu Sennovi",
    "„Šampionem se stáváš ve chvíli, kdy tě nikdo nevidí.“ – sportovní přísloví. I tréninková rána se počítá.",
    "„Padni sedmkrát, vstaň osmkrát.“ – japonské přísloví. Pro brankáře spíš padni sedmdesátkrát a vstaň sedmdesátjednakrát.",
    "„Ve chvíli, kdy zapochybuješ, zda umíš létat, přestaneš to navždy umět.“ – J. M. Barrie, Petr Pan",
    "„Všechno, co jsi kdy chtěl, je na druhé straně strachu.“ – George Addair. Za strachem je šibenice.",
    "„Ke každému místu, které za to stojí, nevede žádná zkratka.“ – Beverly Sills. Ani k čistému kontu.",
    "„Nemusíš být skvělý, abys začal. Ale musíš začít, abys byl skvělý.“ – Zig Ziglar",
    "„Strach je přirozený. Odvaha se učí.“ – Chris Kyle. Každá rána je lekce odvahy.",
    "„Rozdíl mezi obyčejným a výjimečným je to malé něco navíc.“ – Jimmy Johnson. Natáhni se o centimetr dál.",
    "„Vždycky se to zdá nemožné, dokud to není hotové.“ – Nelson Mandela. Jako chytit pět ran za sebou.",
    "„Nikdy neprohrávám. Buď vyhraju, nebo se něco naučím.“ – připisováno Nelsonu Mandelovi",
    "Každá rána je nová šance. Ta minulá už se nepočítá, ta další ještě nepadla. Teď je to jen o tobě.",
    "Stroj nikdy neunaví. Ale ty máš něco, co stroj nemá: hlavu, srdce a chuť vyhrát.",
    "Nejlepší brankáři si nepamatují góly, které dostali. Pamatují si, co se z nich naučili.",
    "Postav se do brány, jako by ti patřila. Protože právě teď ti opravdu patří.",
    "Klid je tvoje nejsilnější zbraň. Kdo zpanikaří, skočí pozdě. Kdo je v klidu, skočí přesně.",
    "Nečekej na zázrak. Připrav se tak dobře, aby zázrak vypadal jako obyčejný zákrok.",
    "Puštěný gól je jen jeden řádek ve statistice. Tvoje reakce na něj je celý příběh.",
    "Dýchej, sleduj míč, věř si. Tři jednoduché kroky, které dělají z dobrých brankářů skvělé.",
    "Odvaha není to, že se nebojíš. Odvaha je, že skočíš, i když se bojíš.",
    "Tvoje statistika se píše právě teď. Každý zákrok je další krok k číslu, na které budeš hrdý.",
    "Nemusíš chytit všechno. Stačí, když chytíš víc než včera. Tak se staví legendy.",
    "Brankář nikdy nevzdává ránu předem. Dokud míč není v síti, pořád je šance.",
    "Soustředění je sval. Čím víc ho trénuješ, tím déle vydrží. Dnes ho posilni.",
    "Dvacet pět ran. Dvacet pět šancí ukázat, kdo je v tomhle studiu jednička.",
    "Každý velký brankář začínal tím, že dostával góly. Rozdíl je v tom, že se nevzdal.",
    "Tvoje největší soupeřka není stroj. Je to myšlenka „to nechytím“. Tu porazit musíš jako první.",
    "Rychlé nohy, pevné ruce, chladná hlava. Recept, který funguje od Jašina až po tebe.",
    "Neohlížej se na poslední ránu. Dívej se jen na tu, která právě přichází.",
    "Chyba není prohra. Prohra je vzdát se po chybě. Zvedni se a chytej dál.",
    "Dnes nemusíš být perfektní. Dnes musíš být lepší než stroj. A to zvládneš.",
    "Každý skok je investice. Některé se vrátí hned, jiné až za týden. Ale vrátí se všechny.",
    "Diváci vidí jen zákrok. Ty víš, kolik tréninku za ním stojí. Buď na to hrdý.",
    "Pevná pozice, oči na míči, tělo připravené. Zbytek už udělá instinkt, který sis vypracoval.",
    "Jedna skvělá směna může změnit, jak se na sebe díváš. Udělej z dneška tu směnu.",
    "Brankář je poslední překážka. Buď ta, přes kterou se dnes nikdo nedostane.",
    "Nejtěžší zákrok je ten po puštěném gólu. Zvládni ho a jsi o level výš.",
    "Nevšímej si únavy, všímej si míče. Únava na tebe klidně počká do konce směny, míč ale nepočká nikdy.",
    "Kdo chce, hledá způsob. Kdo nechce, hledá důvod. Brankáři nehledají výmluvy, hledají míč – a najdou ho.",
    "Sebevědomí není pocit. Je to rozhodnutí. Rozhodni se dnes, že tohle chytíš.",
    "I ten nejmenší posun ruky může rozhodnout. Detaily dělají rozdíl mezi gólem a zákrokem.",
    "Tvoje rukavice jsou připravené. Tvoje hlava taky? Pak je čas ukázat, co v tobě je.",
    "Neměř se s ostatními. Měř se se sebou ze včerejška. Tam je skutečný pokrok.",
    "Penalta je souboj nervů. Stroj žádné nemá, takže máš výhodu – stačí, když ty svoje udržíš.",
    "Dobrý brankář reaguje. Skvělý brankář předvídá. Legendární brankář dělá obojí s úsměvem.",
    "Každá série začíná jedním zákrokem. Udělej ten první a nech to rozjet.",
    "Nepočítej, kolik ran do konce směny zbývá. Počítej, kolik z nich ještě můžeš chytit. To je rozdíl.",
    "Energie, kterou dáš do skoku, se ti vrátí v potlesku. Dej do toho všechno.",
    "Strach z gólu tě zpomalí. Chuť po zákroku tě zrychlí. Vyber si chuť.",
    "Jsi tady, protože to umíš. Teď to ukaž kameře, rozhodčímu i sobě.",
    "Nejlepší odpověď na puštěný gól není vztek ani výmluva. Je to skvělý zákrok hned při další ráně.",
    "Brankář nemá čas na pochybnosti. Má čas jen na rozhodnutí. Rozhoduj se rychle a pevně.",
    "Unavené nohy, ale bdělé oči. Konec směny je přesně ten moment, kdy se rodí hrdinové.",
    "Neboj se skočit naplno a natáhnout se až na doraz. Polovičatý skok chytí jen poloviční míče.",
    "Tvoje práce je jednoduchá na popis a těžká na provedení. Proto ji neumí každý.",
    "Pozitivní hlava chytá víc. Usměj se, nadechni se, a jdi do toho.",
    "Chytit jednu ránu umí každý. Chytat celou směnu na stejné úrovni umí profík.",
    "Tvůj rekord se dá překonat. A nejlépe ho překonáš právě ty, ještě dnes.",
    "Neztrácej energii na výčitky po puštěném gólu. Vlož ji celou do dalšího skoku a ukaž, co umíš.",
    "Míč nerozlišuje mezi amatérem a profesionálem. Rozhoduje jen to, kdo je dnes rychlejší.",
    "Konzistence porazí talent. Chytej stabilně, ránu za ranou a směnu za směnou, a výsledky přijdou samy.",
    "Jednička na zádech není jen číslo. Je to závazek vůči týmu i sobě. Dnes ho naplň do posledního míče.",
    "Když se ti nedaří, vrať se k základům: postoj, pohled, odraz. Základy tě vždycky podrží.",
    "Každý zákrok je důkaz. Důkaz, že trénink funguje a že tvoje rozhodnutí bylo správné.",
    "Stroj určuje jen tempo střelby. Tempo své hlavy, svůj klid a své soustředění určuješ jen ty sám.",
    "Na tuhle chvíli ses připravoval na každém tréninku. Neodkládej ji na později. Chytej teď a naplno.",
    "Tvoje tělo ví, co dělat. Nech ho pracovat a nepřekážej mu pochybnostmi.",
    "Žádná rána není ztracená, dokud se o ni nepokusíš. Natáhni se, i když to vypadá nemožně.",
    "Když jsi unavený, pamatuj: unavený je i soupeř. Jen tenhle je stroj a nikdy to nepřizná.",
    "Chyť tu další. Pak tu další. Takhle jednoduše se píší čistá konta.",
    "Úspěch v bráně nejsou jen zákroky. Je to i klid, který z tebe vyzařuje na kameru.",
    "Dobrý den v bráně začíná dobrou rozcvičkou. Nepodceňuj prvních pět minut, rozhodují o celé směně.",
    "Dívej se na míč, ne na skóre. Skóre se postará samo o sebe.",
    "Tlak není trest, tlak je výsada. Znamená, že na tobě záleží a že od tebe všichni čekají zákrok.",
    "Stůj pevně, reaguj rychle, nikdy se nevzdávej. Tři pravidla, která stačí na celou kariéru.",
    "Pochybnost je zloděj milisekund a v bráně je každá milisekunda drahá. Nedovol jí, aby ti dnes něco ukradla.",
    "Odvážní brankáři občas dostanou gól. Bojácní brankáři ho dostanou skoro vždycky. Buď dnes tím odvážným.",
    "Každá chycená rána je malé vítězství. Sbírej je, dokud nebudeš mít velké.",
    "Nezáleží na tom, kolikrát padneš. Záleží na tom, jak rychle jsi zpátky na nohou.",
    "Hlava nahoru, ruce připravené. Tahle rána může být ta nejlepší z celého dne.",
    "Neprohráváš, dokud nepřestaneš skákat. Každý další skok je nová šance otočit celý den ve svůj prospěch.",
    "Tvůj nejlepší zákrok kariéry teprve přijde. Možná už při příští ráně. Buď připravený, až dorazí.",
    "Dnes je tvoje směna. Tvoje brána. Tvoje pravidla. Ukaž, kdo tady velí.",
    "Brankář, který věří, skočí o kousek dál. A ten kousek často rozhoduje.",
    "Soustřeď se na to, co můžeš ovlivnit: postoj, reakci a nasazení. Zbytek je jen šum.",
    "Velcí brankáři nejsou ti, kdo nikdy nechybují. Jsou to ti, kdo se po chybě zvednou nejrychleji.",
    "Máš minutu do další rány. Nadechni se, vydechni, vynuluj hlavu. Pak znovu do akce.",
    "Neexistuje neudržitelná rána. Existují jen rány, které ještě nikdo nechytil. Buď ten první, kdo to dokáže.",
    "Každá směna tě posouvá dál. I ta, kde se nedařilo. Hlavně ta, protože tě naučila nejvíc.",
    "Chytej pro sebe, pro tým a pro ten pocit, když míč zůstane v rukavicích.",
    "Když všichni čekají gól, překvap je. Na tom je postavená brankářská krása.",
    "Trpělivost je brankářská superschopnost. Nečti budoucnost, počkej na míč a pak udeř rychle jako blesk.",
    "Nechytáš jen míče. Chytáš důvěru týmu, respekt diváků a víru v sebe sama.",
    "Nikdy nepodceňuj sílu jednoho zákroku. Může otočit celý den, náladu ve studiu i tvoje sebevědomí.",
    "Cíl na dnešek je jednoduchý: chytat tak dobře, aby stroj litoval, že tě vůbec kdy potkal.",
    "Když tě bolí ruce, je to znamení, že jsi dnes chytal hodně. To je dobrá bolest.",
    "Tvoje pozice v bráně je tvoje území. Hájit ho máš celou směnu, ne jen pár ran.",
    "Dej do každé rány sto procent. Na konci směny už nebudeš mít, co si vyčítat.",
    "Rychlost se dá natrénovat. Odvaha se dá natrénovat. A ty obojí trénuješ právě teď.",
    "Mysli jako vítěz, skákej jako šampion a chovej se jako profík. Na kameře i mimo ni.",
    "Brankářova síla není v tom, že nedostane gól. Je v tom, že se ho nebojí.",
    "Teď není čas na únavu ani na pochybnosti. Teď je čas na zákrok. Na ten nejlepší, jaký dnes umíš.",
    "Každý den v bráně tě učí něco nového. Dnes se nauč chytit ještě jednu ránu navíc.",
    "Nečekej na ideální ránu, ideální podmínky ani ideální den. Ideální je ta rána, kterou právě chytíš.",
    "Kdo je dobře připravený, nepotřebuje štěstí. Ty jsi trénoval, rozcvičil ses a jsi připravený. Tak do toho.",
    "Ukaž, že místo mezi tyčemi je dnes ta nejbezpečnější zóna v celé Praze.",
    "Jsi poslední linie obrany. A taky ta nejsilnější. Dnes to dokaž každým skokem a každým chyceným míčem.",
    "Nemysli na to, co se může pokazit. Mysli na to, jak skvělé to bude, až to chytíš.",
    "Směna končí, ale tvoje zlepšení pokračuje. Odnes si z dneška aspoň jednu lekci.",
    "Každý velký zákrok začíná malým rozhodnutím: nevzdat to ani tehdy, když to vypadá beznadějně.",
    "Až se po směně podíváš na své statistiky, ať v nich vidíš brankáře, který dal do každé rány všechno.",
    "Penaltu vymyslel brankář. Ir William McCrum z klubu Milford ji navrhl v roce 1890. Brankáři si to zavařili sami.",
    "Pravidlo o pokutovém kopu schválila mezinárodní rada IFAB v roce 1891. Kritici ho tehdy označili za rozsudek smrti pro fotbal.",
    "První penaltu v historii proměnil Billy Heath za Wolverhampton 14. září 1891 proti Accringtonu. Wolves vyhráli 5:0.",
    "Ve Skotsku dostal první penaltu klub Renton 22. srpna 1891 a hned ji proměnil proti Leith Athletic.",
    "McCrumův Milford prohrál v první sezoně irské ligy všech 14 zápasů. Pravidla změnit dokázal, výsledky už ne.",
    "William McCrum byl dědicem textilního impéria, ale po krachu na Wall Street zemřel chudý. Jeho penalta ale žije dál.",
    "Penaltový puntík se na hřišti objevil až v roce 1902. Do té doby se kopalo z čáry dvanáct yardů od branky.",
    "Pokutový kop byl původně zapsán do pravidel jako pravidlo číslo 13. Pro brankáře možná opravdu nešťastné číslo.",
    "McCrumův nápad se zpočátku setkal s posměchem. Předpokládal totiž, že by gentleman mohl úmyslně faulovat.",
    "Gary Lineker natočil v roce 1998 pro BBC dokument o vynálezci penalty Williamu McCrumovi.",
    "Penalta se kope z 11 metrů, tedy 12 yardů, na branku širokou 7,32 metru a vysokou 2,44 metru.",
    "Brankář musí mít při kopu alespoň jednu nohu na brankové čáře nebo za ní. Teprve pak smí vyrazit vpřed.",
    "Plocha branky je skoro 18 metrů čtverečních. Míč má průměr kolem 22 centimetrů. A přesto ho brankáři chytají.",
    "Antonín Panenka dloubl rozhodující penaltu 20. června 1976 v Bělehradě. Sepp Maier skočil vlevo a míč šel doprostřed.",
    "Finále EURO 1976 bylo první velkou soutěží rozhodnutou penaltovým rozstřelem. Československo vyhrálo 5:3.",
    "Před Panenkovou penaltou poslal Uli Hoeness svůj pokus vysoko nad branku. Tlak dokáže potrápit i šampiony.",
    "Všechny zápasy závěrečného turnaje EURO 1976 v Jugoslávii šly do prodloužení. Penaltový rozstřel visel ve vzduchu.",
    "Panenkova penalta zajistila Československu jediný titul mistra Evropy v historii. A brankářům po celém světě noční můry.",
    "Západní Německo prohrálo na velkých turnajích jediný penaltový rozstřel – finále EURO 1976 s Československem.",
    "Na mistrovství světa Německo vyhrálo všechny čtyři penaltové rozstřely, které kdy hrálo.",
    "V rozstřelech na MS Němci za celou historii nedali jen jednu penaltu. Chladné nervy jako ze stroje.",
    "Chris Waddle je jediný hráč, který v rozstřelu MS proti Německu netrefil ani branku. Stalo se to v roce 1990.",
    "První penaltový rozstřel na MS se hrál v roce 1982. Západní Německo v semifinále porazilo Francii 5:4.",
    "Rozstřel Německo–Francie 1982 měl dvanáct penalt. Společně se Švédskem a Rumunskem 1994 je to nejdelší rozstřel MS.",
    "Na mistrovstvích světa se do roku 2022 hrálo 35 penaltových rozstřelů, včetně finále 1994, 2006 a 2022.",
    "FIFA schválila penaltový rozstřel v roce 1970, ale na mistrovství světa se poprvé použil až v roce 1982.",
    "Argentina vyhrála na mistrovství světa nejvíc penaltových rozstřelů ze všech – celkem šest.",
    "Španělsko prohrálo na mistrovstvích světa čtyři penaltové rozstřely, nejvíc ze všech zemí.",
    "Chorvatsko vyhrálo všechny své čtyři rozstřely na MS: dva v roce 2018 a dva v roce 2022.",
    "V roce 1986 stačily Němcům proti Mexiku jen čtyři penalty. Harald Schumacher chytil Mexičanům druhý i třetí pokus.",
    "Japonsko proměnilo v rozstřelu MS 2022 proti Chorvatsku jen jednu penaltu ze čtyř. Nejhorší bilance v historii MS.",
    "Anglie na MS 2006 proti Portugalsku taky proměnila jen jednu penaltu ze čtyř. Ricardo chytil tři.",
    "Finále MS 2022 bylo teprve třetí finále mistrovství světa rozhodnuté penaltami, po letech 1994 a 2006.",
    "Anglie hrála na velkých turnajích 11 penaltových rozstřelů. Čtyři vyhrála, sedm prohrála.",
    "Gareth Southgate nedal rozhodující penaltu v semifinále EURO 1996 proti Německu. Jako trenér pak s Anglií rozstřely vyhrával.",
    "Itálie má v rozstřelech na velkých turnajích bilanci šest výher a sedm proher a proměňuje kolem 71 % penalt.",
    "Německo proměňuje v rozstřelech na velkých turnajích 86,5 % penalt. Pro brankáře soupeře noční můra.",
    "Švýcarsko vyhrálo jen jeden z pěti rozstřelů na velkých turnajích a proměňuje jen 65,2 % penalt.",
    "Ve vyřazovací fázi mistrovství světa rozhodl penaltový rozstřel 21 % zápasů. Ve finále Ligy mistrů dokonce 28 %.",
    "V penaltových rozstřelech skončí bez gólu zhruba 30 % pokusů. To je skoro každá třetí rána.",
    "Ze hry se promění asi 85 % penalt, v rozstřelu jen kolem 75 %. Tlak dělá s nohama zázraky.",
    "Po výkopu doletí míč k bráně už za 500 milisekund. To je kratší doba, než trvá mrknutí a nádech.",
    "Brankář potřebuje nejméně 600 milisekund, aby skočil k tyči, a až 1 000 milisekund do horního rohu.",
    "Zraková reakce trvá asi 200 milisekund a samotný skok dalších 700. Brankář tak potřebuje přes 900 milisekund.",
    "Aby měl brankář šanci chytit ránu k tyči, musí se začít hýbat aspoň 300 milisekund před kontaktem nohy s míčem.",
    "Brankáři skáčou předem do strany asi v 95 % penalt. Střelci na to proto čekají a míří na opačnou stranu.",
    "Ve vzorku 286 penalt zůstal brankář stát uprostřed jen v 6,3 % případů. Přitom do středu šlo 28,7 % ran.",
    "Podle analýzy The Guardian šlo 39,2 % penalt vlevo, 32,2 % vpravo a 28,7 % doprostřed branky.",
    "Ve stejném vzorku brankáři skočili vlevo ve 44,4 % a vpravo ve 49,3 % případů. Střed zůstával opuštěný.",
    "Na EURO 2004 trvala cesta míče od kopu k brankové čáře mezi 500 a 700 milisekundami.",
    "Některé studie uvádějí, že prudká rána doletí k bráně dokonce za 0,2 až 0,3 sekundy. Rychlejší než lusknutí prstů.",
    "Psycholog Geir Jordet zjistil, že hráči, kteří po hvizdu spěchají ke kopu, častěji nedají gól. Spěch je nepřítel.",
    "Výzkum ukázal, že dobří brankáři čtou směr kopu z nohy, kterou střelec kope, ze stojné nohy i z míče.",
    "Speciální tréninkový program pomohl brankářům lépe odhadnout směr penalty a stihnout reagovat včas.",
    "Podle studie závisí zákrok hlavně na tom, kdy brankář začne pohyb. U ran blízko tyče rozhoduje i rychlost míče.",
    "Výzkum s vrhačem míčů ukázal, že existuje zóna branky, kterou brankář při penaltě fyzicky nemá šanci pokrýt.",
    "Na MS 2022 brankáři ve skupinách chytili asi 35 % penalt mířících na bránu. V roce 2018 jen 13,6 %.",
    "Na MS 2014 chytili brankáři ve skupinové fázi jen jednu z deseti penalt mířících na bránu. Pouhých deset procent.",
    "Rekordní sezona Premier League byla 2017/18: brankáři chytili 21 z 80 penalt, tedy 26,3 %.",
    "Nejlepší úspěšnost proti penaltám v historii Premier League má Dmitrij Charin: chytil 5 z 11, tedy 45,5 %.",
    "Manuel Almunia chytil v Premier League 6 ze 14 penalt. Úspěšnost 42,9 % ho řadí mezi nejlepší specialisty.",
    "Serie A má nejvyšší úspěšnost brankářů proti penaltám v Evropě: 21,4 % ze 601 pokusů v letech 2020–2025.",
    "Ve španělské La Lize chytali brankáři v letech 2020–2025 přes 18 % penalt. Premier League měla nejnižší podíl.",
    "Wojciech Szczęsny chytal v Serii A 25,54 % penalt. Výrazně víc než ligový průměr 21,4 %.",
    "Brazilec Diego Alves chytal v La Lize skoro polovinu penalt, 48,8 %. Španělský rekord, ze kterého šel strach.",
    "Podle analýzy JD Sports má nejlepší kariérní úspěšnost proti penaltám Australan Mathew Ryan: 37 %.",
    "Ve stejné analýze skončil David de Gea pátý s 27 % chycených penalt.",
    "Petr Čech chytil v Premier League celkem čtyři penalty a předvedl přes tisíc zákroků.",
    "Lev Jašin připisoval své přes 150 chycených penalt předzápasovému rituálu. Každý brankář má svůj.",
    "Livaković chytil na MS 2022 Japoncům Minaminovi, Mitomovi i Jošidovi. Tři zákroky, jeden postup.",
    "Subašić chytil v roce 2018 v rozstřelu proti Dánsku tři penalty a Chorvatsko pak došlo až do finále MS.",
    "Martínez v rozstřelu finále MS 2022 zastavil Comana. Argentina vyhrála 4:2 a získala titul po 36 letech.",
    "Martínez je známý psychologickými hrami v rozstřelech. Snaží se střelce rozhodit a přimět ho k zaváhání.",
    "Rozstřel začíná losem mincí. Rozhodne se, který tým kope první a na kterou branku se bude kopat.",
    "Pravidlo o malé domů platí od roku 1992. Po nudném MS 1990 brankáři nesmějí chytat úmyslnou přihrávku nohou od spoluhráče.",
    "Posledním velkým turnajem před zavedením pravidla o malé domů bylo EURO 1992. Vyhrálo ho Dánsko se Schmeichelem.",
    "Od roku 1997 nesmí brankář chytit do rukou ani míč přímo z autového vhazování spoluhráče.",
    "Od sezony 2025/26 smí brankář držet míč v rukou jen osm sekund. Jinak soupeř dostane rohový kop.",
    "Při novém osmisekundovém pravidle odpočítává rozhodčí posledních pět sekund zvednutou rukou. Brankář tak vidí, kolik mu zbývá.",
    "Dříve platil pro brankáře limit šesti sekund a trestem byl nepřímý kop. Od roku 2025 je to roh.",
    "Pravidlo o malé domů změnilo brankáře v hráče, kteří umí kopat jako záložníci. Typickým příkladem je Ederson.",
    "Analýza 536 penalt z Ligy mistrů a Evropské ligy ukázala, kde se nejčastěji dávají a chytají góly.",
    "Penalty se nejhůř chytají u tyčí a v horních rozích. Šance tam je malá, ale podle studií není nulová.",
    "Při penaltě rozhoduje i výška rány. Vědci zkoumají, jak výška míče ovlivňuje šanci brankáře na zákrok.",
    "Brankář nesmí před kopem vyběhnout z brankové čáry dopředu. Po čáře se ale pohybovat smí.",
    "Střelci podle výzkumu čekají na brankářův pohyb a pak mění směr. Kdo se nehne příliš brzy, má výhodu.",
    "Změnit směr kopu na poslední chvíli není vždy možné. Mozek potřebuje čas na zpracování obrazu a úpravu pohybu.",
    "Podle analýzy JD Sports chytají brankáři v posledních zápasech zhruba o tři procentní body víc penalt než za celou kariéru.",
    "V sezoně 2022/23 klesla v Premier League úspěšnost proměňování penalt na nejnižší hodnotu za pět sezon.",
    "Penalta je jediná situace ve fotbale, kde stojí proti sobě jen střelec a brankář. Čistý souboj jeden na jednoho.",
    "Prvních pět penalt v rozstřelu kope každý tým střídavě. Pokud je stále nerozhodně, pokračuje se po jedné.",
    "V rozstřelu nesmí žádný hráč kopat podruhé, dokud nekopali všichni oprávnění hráči jeho týmu, včetně brankáře.",
    "Kdyby se rozstřel protáhl, kope nakonec i brankář. Takže trénuj i kopání, nikdy nevíš.",
    "Ve studiu Penalty Arena padá rána zhruba každou minutu. Za jednu směnu tak máš kolem 25 šancí zazářit.",
    "Stroj kope pokaždé stejnou technikou. O to víc rozhoduje tvoje reakce, postavení a odhad.",
    "Na stroj se nedá číst řeč těla. Brankář se tu musí spolehnout na čistou reakci, postoj a soustředění.",
    "Brána má v našem studiu deset sektorů. Každý z nich je jiná výzva – a každý se dá chytit.",
    "Rozdíl mezi gólem a zákrokem bývá pár centimetrů a pár milisekund. Přesně tam se rozhoduje o legendách.",
    "Panenka kopal v rozstřelu finále EURO 1976 až devátou penaltu. Celý stadion čekal ránu, přišel dloubák.",
    "Statisticky je penalta pro střelce výhodná. Proto každý chycený pokus v rozstřelu tolik rozhoduje.",
  ];
  var statsMonth = "Listopad 2026";
  // Jméno, zákroky a úspěšnost v procentech.
  var monthlyGoalies = [
    ["Yann",974,"66,2"],
    ["Wladimiro",1693,"64,0"],
    ["Manuel",1201,"63,3"],
    ["Kasper",1694,"61,6"],
    ["Gianluigi",1379,"60,1"],
    ["Hugo",1774,"53,8"],
    ["Rui",1379,"52,6"],
    ["Thibaut",1692,"51,7"],
    ["Bart",686,"51,8"],
    ["Konstantinos",145,"48,3"],
    ["Unai",1271,"50,4"],
    ["Dean",840,"49,8"],
    ["Jose",1024,"49,5"],
    ["Emil",535,"45,6"],
    ["Pietro",584,"45,0"],
    ["Denes",243,"42,3"],
    ["Mike",197,"41,5"],
    ["Bento",538,"37,8"],
    ["Noah",461,"36,2"],
  ];
  var statsNumber = new Intl.NumberFormat("cs-CZ");
  var MONTHLY_STATS = monthlyGoalies.map(function ([name, saves, rate]) {
    return statsMonth + " · " + name + ": " + statsNumber.format(saves) + " zákroků, úspěšnost " + rate + " %.";
  });
  var nextStatIndex = 0;
  var showStatNext = true;
  var phraseDeck = [];
  var lastTvPhrase;
  function nextTvPhrase() {
    if (!phraseDeck.length) {
      phraseDeck = TV_PHRASES.slice();
      for (var i = phraseDeck.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var item = phraseDeck[i];
        phraseDeck[i] = phraseDeck[j];
        phraseDeck[j] = item;
      }
      var last = phraseDeck.length - 1;
      if (phraseDeck[last] === lastTvPhrase) {
        phraseDeck[last] = phraseDeck[0];
        phraseDeck[0] = lastTvPhrase;
      }
    }
    lastTvPhrase = phraseDeck.pop();
    return lastTvPhrase;
  }
  var C = {
    red: "#d32a1f", redD: "#a81f16", grey: "#d8d8d8", greyD: "#b4b4b4", white: "#f4f4f4", whiteD: "#c9c9c9",
    skin: "#e3a77c", skinD: "#c68a60", beard: "#5b3b24", hair: "#3e2716", black: "#1a1a1a"
  };
  var U = CFG.height / 39; // 1 kostička v px (nohy 12 + tělo 12 + hlava 8 + klobouk 7)
  var R = 10, GRAV = 900, JUGGLE_P = 0.55;

  var wrap = document.createElement("div");
  wrap.id = "herna-avatars-stage";
  wrap.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:100%;pointer-events:none;overflow:hidden;";
  var canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  var caption = document.createElement("div");
  caption.className = "avatar-caption";
  caption.setAttribute("role", "status");
  var captionText = document.createElement("span");
  captionText.className = "avatar-caption-text";
  caption.appendChild(captionText);
  wrap.appendChild(canvas);
  wrap.appendChild(caption);
  var ctx = canvas.getContext("2d");

  var W = 900;
  var moveStyle = 0;
  var av = { x: 160, vx: 0, facing: 1, state: "walk", timer: 3, t: 0, ph: 0, view: 0, wantJuggle: false, kicked: false, speech: null, speechTimer: 0 };
  var ball = { x: 360, y: R, vx: 0, vy: 0, rot: 0, held: false };
  var puffs = [];
  var speechTick = 4;
  var captionEffects = ["rise", "reveal", "pop"];
  var lastCaptionEffect = Math.floor(Math.random() * captionEffects.length);
  window.__hernaAvatar = { av: av, ball: ball }; // pro ladění v konzoli

  var DUR = { idle: 1.2, wave: 2, celebrate: 1.8, lie: 2.5, pushups: 3, fart: 1.8, finger: 2, sprint: 2.5, hop: 2.4, crawl: 3, climb: 4.2, poop: 3.2, armGag: 3.6, pee: 6 };
  var actionPool = ["sprint", "sprint", "hop", "hop", "crawl", "climb", "chase", "juggle", "pushups", "wave", "fart", "lie", "finger", "celebrate"];
  var gagLines = { poop: "Ups… rozhodčí, máme technickou pauzu!", armGag: "Au! Příště chytám jenom nohama." };
  var moveSpeeds = { sprint: 3.2, hop: 1.8, crawl: 1.25 };
  var REST_DURATION = 180;
  var nextRestAt = performance.now() + 30000;
  var restEndsAt = 0;
  var nextPeeAt = performance.now() + 60000; // první po minutě, pak zhruba každé 3 min
  // Pět typů pohybu × deset kombinací tempa a rozsahu.
  var generatedMoves = ["sprint", "hop", "crawl", "climb", "dance"];
  var moveTempos = [0.8, 0.9, 1, 1.15, 1.3];
  function text(id) { var el = document.getElementById(id); var t = el && el.textContent.trim(); return t && t !== "—" ? t : "Hráči"; }
  function setState(s, timer) { av.state = s; av.t = 0; av.timer = timer; av.kicked = false; }
  function startWalk() { setState("walk", 2.5 + Math.random() * 3.5); av.facing = Math.random() < 0.5 ? 1 : -1; }
  function startChase(juggle) {
    setState("chase", 7);
    av.wantJuggle = juggle;
    av.slideMode = !juggle && Math.random() < 0.3;
    av.tripAt = Math.random() < 0.15 ? 0.5 + Math.random() : Infinity; // občas zakopne
  }
  function doAction(a) {
    // rozdělanou akci s míčem nebo na zemi nepřerušujeme
    if (/^(kick|juggle|slide|fall|lie|pushups|hop|climb|climb-approach|poop|armGag|pee|rest-.*)$/.test(av.state)) return;
    if (a === "chase" || a === "juggle") startChase(a === "juggle");
    else if (a === "walk") startWalk();
    else if (a === "climb") {
      av.facing = av.x < W / 2 ? -1 : 1;
      setState("climb-approach", 1 + W / (2 * CFG.walkSpeed * 3.2));
    }
    else setState(a, DUR[a] || 2);
    if (!MONTHLY_STATS.length && gagLines[a]) {
      av.speech = gagLines[a];
      av.speechTimer = DUR[a];
    }
  }
  function nextState() {
    var r = Math.random();
    if (r < 0.22) startWalk();
    else if (r < 0.44) startChase(false);
    else if (r < 0.53) startChase(true);
    else startActiveMove();
  }
  function startActiveMove() {
    // Přechod po dokončení akce neblokují pravidla pro přerušení hláškou.
    setState("idle", 0);
    var choice = Math.random();
    if (performance.now() >= nextRestAt && W >= 160 && Math.random() < 0.18) {
      setState("rest-approach", 0);
      return;
    }
    if (performance.now() >= nextPeeAt) {
      nextPeeAt = performance.now() + (150 + Math.random() * 60) * 1000;
      doAction("pee");
    } else if (choice < 0.12) {
      doAction(Math.random() < 0.5 ? "poop" : "armGag");
    } else if (choice < 0.78) {
      moveStyle = Math.floor(Math.random() * 10);
      var move = generatedMoves[Math.floor(Math.random() * generatedMoves.length)];
      doAction(move);
      if (move === "dance") av.timer = 2.8;
    } else {
      doAction(actionPool[Math.floor(Math.random() * actionPool.length)]);
    }
  }
  function footX() { return av.x + av.facing * 5.5 * U; }

  function update(dt) {
    av.t += dt;
    av.timer -= dt;
    var speed = 0;
    if (av.state === "walk") {
      speed = CFG.walkSpeed;
      if (av.x < 60) av.facing = 1; else if (av.x > W - 60) av.facing = -1;
      if (av.timer <= 0) nextState();
    } else if (av.state === "rest-approach") {
      var corner = Math.min(115, W / 2);
      speed = CFG.walkSpeed * 1.6;
      av.facing = av.x < corner ? 1 : -1;
      if (Math.abs(av.x - corner) <= speed * dt) {
        av.x = corner;
        av.facing = 1;
        speed = 0;
        setState("rest-drink", 2.8);
      }
    } else if (av.state === "rest-drink" && av.timer <= 0) {
      setState("rest-lie", REST_DURATION);
      restEndsAt = performance.now() + REST_DURATION * 1000;
    } else if (av.state === "rest-lie" && performance.now() >= restEndsAt) {
      setState("rest-rise", 1.4);
    } else if (av.state === "rest-rise" && av.timer <= 0) {
      nextRestAt = performance.now() + 12 * 60 * 1000;
      setState("walk", 4);
      av.facing = 1;
    } else if (/^rest-/.test(av.state)) {
      // Scénka zůstává na místě; hlášky mají vlastní časovač.
    } else if (moveSpeeds[av.state]) {
      speed = CFG.walkSpeed * moveSpeeds[av.state] * moveTempos[moveStyle % 5];
      if (av.x <= 42) av.facing = 1;
      else if (av.x >= W - 42) av.facing = -1;
      if (av.timer <= 0) startActiveMove();
    } else if (av.state === "climb-approach") {
      speed = CFG.walkSpeed * 3.2;
      var edge = av.facing < 0 ? 40 : W - 40;
      if (Math.abs(av.x - edge) <= speed * dt) {
        av.x = edge;
        speed = 0;
        setState("climb", DUR.climb);
      } else if (av.timer <= 0) startActiveMove();
    } else if (av.state === "climb") {
      if (av.timer <= 0) {
        av.facing *= -1;
        setState("sprint", DUR.sprint);
      }
    } else if (av.state === "chase") {
      var d = ball.x - av.x, gap = Math.abs(d) - 5.5 * U;
      av.facing = d >= 0 ? 1 : -1;
      if (av.t > av.tripAt) setState("fall", 2.4);
      else if (av.slideMode && gap > 30 && gap < 110 && ball.y < R + 15) setState("slide", 1.1);
      else if (gap > 4) speed = CFG.walkSpeed * 2.4;
      else if (ball.y < R + 25) {
        if (av.wantJuggle) { setState("juggle", 3 + Math.random() * 2.5); ball.held = true; }
        else setState("kick", 0.5);
      }
      if (av.state === "chase" && av.timer <= 0) startWalk();
    } else if (av.state === "kick") {
      if (!av.kicked && av.t >= 0.24) {
        av.kicked = true;
        if (ball.held || (Math.abs(ball.x - footX()) < 30 && ball.y < R + 35)) {
          ball.held = false;
          ball.x = footX();
          ball.vx = av.facing * (260 + Math.random() * 220);
          ball.vy = 200 + Math.random() * 220;
        }
      }
      if (av.timer <= 0) { if (Math.random() < 0.35) setState("celebrate", 1.8); else startWalk(); }
    } else if (av.state === "juggle") {
      if (av.timer <= 0) setState("kick", 0.5);
    } else if (av.state === "slide") {
      speed = CFG.walkSpeed * 3.4 * Math.max(0, 1 - av.t / 0.8);
      var ahead = (ball.x - av.x) * av.facing;
      if (!av.kicked && ahead > 0 && ahead < 13 * U + 12 && ball.y < R + 20) {
        av.kicked = true;
        ball.vx = av.facing * (320 + Math.random() * 160);
        ball.vy = 140 + Math.random() * 120;
      }
      if (av.timer <= 0) startWalk();
    } else if (av.state === "fall") {
      speed = CFG.walkSpeed * 2.4 * Math.max(0, 1 - av.t / 0.35);
      if (av.timer <= 0) startWalk();
    } else if (av.state === "fart") {
      if (!av.kicked && av.t > 0.4) {
        av.kicked = true;
        for (var i = 0; i < 10; i++) {
          puffs.push({ x: av.x - av.facing * 3 * U, y: -11 * U, vx: -av.facing * (15 + Math.random() * 45), vy: -(8 + Math.random() * 25), r: 6 + Math.random() * 6, life: 1.2 + Math.random() * 0.8 });
        }
        if (!MONTHLY_STATS.length && !av.speech) { av.speech = "Prrrr…"; av.speechTimer = 1.6; }
      }
      if (av.timer <= 0) nextState();
    } else if (av.state === "pee") {
      // hláška přebíjí i rotaci statistik
      if (!av.kicked && av.t >= 4.4) { av.kicked = true; av.speech = "Lepší jak sex"; av.speechTimer = 2.4; }
      if (av.timer <= 0) startActiveMove();
    } else if (av.timer <= 0) nextState();

    var front = FRONT[av.state] || (av.state === "armGag" && av.t >= 0.8);
    av.view += Math.max(-dt * 4, Math.min(dt * 4, (front ? 1 : 0) - av.view));
    puffs = puffs.filter(function (p) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += 22 * dt; return p.life > 0; });

    av.vx = av.facing * speed;
    av.x = Math.max(40, Math.min(W - 40, av.x + av.vx * dt));
    // fáze kroku podle ujeté vzdálenosti, aby nohy neklouzaly po zemi
    if (speed) av.ph += dt * speed / (U * (av.state === "chase" ? 19.5 : 12.5)) * Math.PI;

    if (ball.held) {
      var q = (av.t % JUGGLE_P) / JUGGLE_P;
      ball.x = footX();
      ball.y = R + 6 + 60 * Math.sin(Math.PI * q);
      ball.vx = ball.vy = 0;
      ball.rot += 6 * dt;
    } else {
      ball.vy -= GRAV * dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      if (ball.y <= R) { ball.y = R; ball.vy = ball.vy < -60 ? -ball.vy * 0.55 : 0; ball.vx *= Math.pow(0.5, dt); }
      if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx) * 0.8; }
      if (ball.x > W - R) { ball.x = W - R; ball.vx = -Math.abs(ball.vx) * 0.8; }
      if (ball.y === R && Math.abs(ball.vx) < 3) ball.vx = 0;
      ball.rot += ball.vx / R * dt;
    }
  }

  // úhly končetin v radiánech, kladný = dopředu (zepředu = do strany nahoru); rot = náklon těla kolem boků
  var STAND = { lf: 0, lb: 0, af: 0, ab: 0, rot: 0, hip: 12, jump: 0 };
  var FRONT = { idle: 1, wave: 1, celebrate: 1, finger: 1 }; // tyhle akce dělá čelem k divákům
  function pose() {
    var t = av.t, st = av.state, k = 1, p = { lf: 0, lb: 0, af: 0, ab: 0, rot: 0, hip: 12, jump: 0, finger: false };
    var tempo = moveTempos[moveStyle % 5];
    var big = moveStyle >= 5;
    if (/^(walk|chase|sprint|climb-approach|rest-approach)$/.test(st) && av.vx !== 0) {
      var run = st !== "walk", A = run ? 0.95 : 0.55, s = Math.sin(av.ph);
      p.lf = A * s; p.lb = -A * s; p.af = -A * 0.9 * s; p.ab = A * 0.9 * s;
      p.rot = run ? (big ? 0.28 : 0.14) : 0.03;
      p.hip = 12 + Math.abs(Math.cos(av.ph)) * (run ? 0.9 : 0.4);
    } else if (st === "rest-drink") {
      var sip = Math.max(0, Math.min(1, t / 0.5, (1.95 - t) / 0.35));
      var slump = Math.max(0, Math.min(1, (t - 1.95) / 0.85));
      p.af = 0.75 + sip * 1.55;
      p.rot = -0.13 * sip - 1.42 * slump;
      p.hip = 12 - 9 * slump;
      p.bottle = true;
      p.bottleTilt = sip * 0.8;
    } else if (st === "rest-lie" || st === "rest-rise") {
      var lying = st === "rest-lie" ? 1 : Math.max(0, 1 - t / 1.4);
      p.rot = -1.42 * lying;
      p.hip = 12 - 9 * lying + Math.sin(t * 2) * 0.12 * lying;
      p.af = 0.75 - 0.3 * lying;
      p.lb = 0.35 * lying;
      p.bottle = true;
    } else if (st === "hop") {
      var hopPhase = t / (0.8 / tempo);
      var airtime = Math.sin(Math.PI * (hopPhase % 1));
      p.jump = (big ? 140 : 85) * airtime * Math.min(1, Math.max(0, av.timer) * 8);
      p.lf = 0.9 * airtime; p.lb = -0.65 * airtime;
      p.af = 2.45 * airtime; p.ab = 1.8 * airtime;
      p.rot = 0.18 * airtime;
    } else if (st === "crawl") {
      var step = Math.sin(av.ph * (big ? 1.8 : 1.2));
      p.rot = 1.18; p.hip = 5.5 + 0.4 * Math.abs(step);
      p.lf = -0.42 + 0.48 * step; p.lb = -0.42 - 0.48 * step;
      p.af = 1.9 - 0.48 * step; p.ab = 1.9 + 0.48 * step;
    } else if (st === "climb") {
      var reach = Math.sin(t * 14 * tempo);
      var progress = t / DUR.climb;
      var climbEnd = big ? 0.42 : 0.5;
      var slideStart = 0.72;
      p.jump = progress < climbEnd ? progress / climbEnd :
        1 - Math.pow(Math.max(0, (progress - slideStart) / (1 - slideStart)), 2);
      p.fullHeight = true;
      p.rot = 0.25;
      p.af = 2.05 + 0.6 * reach; p.ab = 2.05 - 0.6 * reach;
      p.lf = 0.35 - 0.65 * reach; p.lb = 0.35 + 0.65 * reach;
      if (progress >= climbEnd && progress < slideStart) {
        p.splat = true;
        p.rot = 0;
        p.af = 1.8; p.ab = -1.6;
        p.lf = 0.7; p.lb = -0.8;
      }
    } else if (st === "dance") {
      var beat = Math.sin(t * 12 * tempo);
      p.jump = (big ? 30 : 14) * Math.abs(beat);
      p.rot = beat * (big ? 0.35 : 0.18);
      p.af = 1.4 + beat; p.ab = 1.4 - beat;
      p.lf = beat * 0.7; p.lb = -p.lf;
    } else if (st === "kick") {
      p.lf = t < 0.18 ? -0.9 * t / 0.18 : t < 0.3 ? -0.9 + 2.3 * (t - 0.18) / 0.12 : 1.4 * Math.max(0, 1 - (t - 0.3) / 0.2);
      p.af = -0.5; p.ab = 0.6; p.rot = -0.08;
    } else if (st === "juggle") {
      var q = (t % JUGGLE_P) / JUGGLE_P;
      p.lf = 0.9 * Math.max(0, 1 - Math.min(q, 1 - q) / 0.18);
      p.af = 0.5; p.ab = -0.5;
    } else if (st === "celebrate") {
      p.af = p.ab = 2.9 + 0.2 * Math.sin(t * 14);
      p.jump = Math.abs(Math.sin(t * 7)) * 16;
      p.lf = 0.25; p.lb = -0.15;
    } else if (st === "wave") {
      p.af = 2.7 + 0.35 * Math.sin(t * 10);
    } else if (st === "finger") {
      p.af = 2.75 + 0.06 * Math.sin(t * 16); p.ab = 0.1; p.finger = true;
    } else if (st === "slide") {
      k = Math.min(1, t / 0.12, av.timer / 0.3);
      p.rot = -1.05; p.hip = 3.8; p.lf = 0.35; p.lb = 0.2; p.af = 0.9; p.ab = -0.5;
    } else if (st === "fall") {
      k = Math.min(1, t / 0.35, av.timer / 0.6);
      p.rot = 1.5; p.hip = 2.7; p.af = p.ab = 2.6; p.lf = 0.15 * Math.sin(t * 9); p.lb = -p.lf;
    } else if (st === "lie") {
      k = Math.min(1, t / 0.5, av.timer / 0.5);
      p.rot = -1.5; p.hip = 2.7; p.af = p.ab = 2.9; p.lb = 0.35;
    } else if (st === "pushups") {
      k = Math.min(1, t / 0.5, av.timer / 0.5);
      // tělo se kývá kolem špiček, ruka dosahuje na zem
      var b = 0.2 + 0.28 * (0.5 + 0.5 * Math.cos(t * 5)), sh = 1 + 23 * Math.sin(b);
      p.rot = Math.PI / 2 - b; p.hip = 1 + 12 * Math.sin(b);
      p.af = p.ab = p.rot + Math.acos(Math.min(1, sh / 12));
    } else if (st === "poop") {
      k = Math.min(1, t / 0.36, av.timer / 0.6);
      p.hip = 7; p.rot = 0.32;
      p.lf = 0.82; p.lb = -0.65; p.af = 0.9; p.ab = 0.65;
    } else if (st === "armGag") {
      if (t < 0.8) {
        k = Math.sin(Math.PI * t / 0.8);
        p.rot = 1.45; p.hip = 3; p.af = 2.35; p.ab = 1.4;
      } else {
        p.af = 0.3; p.ab = 0.6; p.sling = true;
      }
    } else if (st === "pee") {
      k = Math.min(1, t / 0.4, av.timer / 0.5);
      var shake = t > 3.9 && t < 4.4 ? 0.25 * Math.sin(t * 40) : 0;
      p.rot = -0.1; p.af = 0.45 + shake; p.ab = 0.35; p.lf = 0.12; p.lb = -0.12;
      p.pee = t > 0.5;
    } else if (st === "fart") {
      p.rot = 0.25; p.af = 0.3; p.ab = -0.4; p.jump = t > 0.4 && t < 0.55 ? 3 : 0;
    } else {
      p.af = 0.06 * Math.sin(t * 2); p.ab = -p.af;
      p.hip = 12 + 0.08 * (1 + Math.sin(t * 2));
    }
    k = Math.max(0, k);
    if (k < 1) for (var key in STAND) p[key] = STAND[key] + (p[key] - STAND[key]) * k;
    return p;
  }

  function part(x, y, w, h, c, shade) {
    ctx.fillStyle = c; ctx.fillRect(x, y, w, h);
    if (shade) { ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x, y, w, h); }
  }
  // noha/ruka z boku: x0 = posun kloubu (pro pohled zepředu), boot = šířka kopačky
  function leg(x0, a, sh, boot) {
    ctx.save(); ctx.translate(x0, -12); ctx.rotate(-a);
    part(-2, 0, 4, 4.5, C.red, sh);      // trenky
    part(-2, 4.5, 4, 1, C.skin, sh);     // koleno
    part(-2, 5.5, 4, 4.5, C.redD, sh);   // štulpna
    part(-2, 10, boot, 2, C.white, sh);  // kopačka
    ctx.restore();
  }
  function arm(x0, a, sh, finger, bottle, bottleTilt) {
    ctx.save(); ctx.translate(x0, -23); ctx.rotate(-a);
    part(-1.5, -1, 3, 10, C.red, sh);    // rukáv
    part(-1.7, 9, 3.4, 3, C.white, sh);  // rukavice
    part(-1.7, 9, 3.4, 0.7, C.whiteD, sh);
    if (finger) { part(-1.7, 11.3, 3.4, 1.2, C.whiteD, sh); part(-0.5, 11.5, 1, 3.6, C.white, sh); }
    if (bottle) {
      ctx.translate(2.4, 10.5);
      ctx.rotate(a - Math.PI / 2 + (bottleTilt || 0));
      part(-2.2, -3, 4.4, 6, "#397653");
      part(-1, -6.5, 2, 4, "#397653");
      part(-1.1, -7, 2.2, 1.1, "#dfb956");
      part(-2.2, -0.8, 4.4, 2.5, "#efe1ba");
    }
    ctx.restore();
  }
  function hat(logoX) {
    part(-5.5, -33, 11, 1, C.white);
    part(-3.5, -39.5, 7, 6.5, C.white);
    part(-3.5, -39.5, 1.2, 6.5, C.whiteD);
    part(-3.5, -35.5, 7, 1.8, C.red);
    part(logoX, -35.2, 1.2, 1.2, C.white);
  }
  function drawSide(p) {
    ctx.translate(0, 12 - p.hip);
    ctx.translate(0, -12); ctx.rotate(p.rot); ctx.translate(0, 12); // náklon kolem boků
    arm(0, p.ab, true);
    leg(0, p.lb, true, 5.2);
    leg(0, p.lf, false, 5.2);
    part(-2.5, -24, 5, 12.5, C.grey);
    part(-2.5, -24, 1, 12.5, C.greyD);
    part(-2.5, -24, 5, 0.8, C.red);
    part(1.4, -22, 1.1, 4, C.red);
    part(-2.5, -13, 5, 1.5, C.red);
    part(-4, -32, 8, 8, C.skin);
    part(-4, -32, 2.5, 6, C.hair);
    part(-1, -29, 1.5, 2, C.skinD);
    part(1.5, -30.8, 2.5, 0.6, C.hair);
    part(1.5, -29.8, 1, 1, "#fff");
    part(2.5, -29.8, 1, 1, C.black);
    part(0, -27, 4, 3, C.beard);
    part(-1.5, -26, 1.5, 2, C.beard);
    hat(1.5);
    arm(0, p.af, false, p.finger, p.bottle, p.bottleTilt);
    if (p.pee) {
      part(2.5, -13.4, 2.6, 1.1, C.skin);
      part(4.7, -13.4, 0.9, 1.1, C.skinD);
    }
  }
  function drawFront(p) {
    ctx.translate(0, 12 - p.hip);
    // zepředu: nohy se roztahují do stran, ruce zvedají bokem (pravá ruka = af)
    leg(-2, -Math.abs(p.lb) * 0.5, false, 4);
    leg(2, Math.abs(p.lf) * 0.5, false, 4);
    part(-4, -24, 8, 12.5, C.grey);
    part(-4, -24, 8, 0.8, C.red);
    part(-1, -24, 2, 1.6, C.red);
    part(1, -22.5, 2, 2, C.red);
    part(1.5, -22, 1, 1, C.white);
    part(-4, -13, 8, 1.5, C.red);
    arm(-5.5, -p.ab, false);
    arm(5.5, p.af, false, p.finger);
    if (p.sling) {
      ctx.save();
      ctx.translate(-2.5, -24);
      ctx.rotate(-0.45);
      part(-0.5, 0, 1, 10, C.white);
      ctx.restore();
      part(-3.5, -17.5, 7.5, 3.8, C.white);
      part(-3.5, -14.5, 7.5, 0.8, C.whiteD);
    }
    part(-4, -32, 8, 8, C.skin);
    part(-4, -32, 8, 1, C.hair);
    part(-4, -32, 0.8, 4, C.hair);
    part(3.2, -32, 0.8, 4, C.hair);
    part(-3, -30.8, 2, 0.6, C.hair);
    part(1, -30.8, 2, 0.6, C.hair);
    part(-3, -29.8, 1, 1, "#fff");
    part(-2, -29.8, 1, 1, C.black);
    part(1, -29.8, 1, 1, C.black);
    part(2, -29.8, 1, 1, "#fff");
    part(-0.5, -28.7, 1, 1.4, C.skinD);
    part(-4, -27, 8, 3, C.beard);
    part(-4, -28, 1, 1, C.beard);
    part(3, -28, 1, 1, C.beard);
    part(-1.5, -26.4, 3, 0.6, "#2e1b0f");
    hat(-0.6);
  }
  function drawAvatar(floorY, p) {
    var x = av.x;
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath(); ctx.ellipse(x, floorY, 6 * U, 1.3 * U, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(x, floorY - p.jump);
    if (p.splat) ctx.scale(1.42, 0.78);
    // otočka: bok se zúží na nulu, pak se rozšíří pohled zepředu
    var v = p.splat ? 1 : av.view;
    if (v < 0.5) { ctx.scale(av.facing * U * Math.max(0.001, 1 - 2 * v), U); drawSide(p); }
    else { ctx.scale(U * (2 * v - 1), U); drawFront(p); }
    ctx.restore();
  }
  function drawBall(floorY) {
    var lift = Math.max(0, ball.y - R);
    ctx.fillStyle = "rgba(0,0,0," + (0.25 * Math.max(0.3, 1 - lift / 120)) + ")";
    ctx.beginPath(); ctx.ellipse(ball.x, floorY, R, R * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(ball.x, floorY - ball.y);
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fillStyle = "#fff"; ctx.fill();
    ctx.save(); ctx.clip(); ctx.rotate(ball.rot); ctx.fillStyle = "#222";
    ctx.fillRect(-3, -3, 6, 6); ctx.fillRect(6, -2, 5, 4); ctx.fillRect(-11, -2, 5, 4); ctx.fillRect(-2, 6, 4, 5); ctx.fillRect(-2, -11, 4, 5);
    ctx.restore();
    ctx.strokeStyle = "#111"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  }

  function drawPee(floorY, p) {
    var t = av.t, flow = Math.min(1, Math.max(0, (t - 0.8) / 0.4, 0)) * Math.min(1, Math.max(0, (3.9 - t) / 0.3));
    var poolT = Math.max(0, Math.min(1, (t - 1) / 2.6));
    var fade = Math.min(1, av.timer / 0.5);
    if (poolT > 0) {
      ctx.fillStyle = "rgba(235,200,40," + (0.6 * fade) + ")";
      ctx.beginPath(); ctx.ellipse(av.x + av.facing * 20 * U, floorY, (3 + 9 * poolT) * U, (0.8 + 1.2 * poolT) * U, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (flow <= 0) return;
    var sx = av.x + av.facing * 5.6 * U, sy = floorY - (p.hip - 0.6) * U;
    var ex = av.x + av.facing * (8 + 12 * flow) * U;
    ctx.save();
    ctx.strokeStyle = "rgba(250,215,50,0.95)";
    ctx.lineWidth = Math.max(1.5, 0.7 * U);
    ctx.lineCap = "round";
    ctx.setLineDash([6, 3]);
    ctx.lineDashOffset = -t * 90;
    ctx.beginPath(); ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + av.facing * 9 * U, sy - 6 * U, ex, floorY);
    ctx.stroke();
    ctx.restore();
  }

  var last = performance.now();
  var running = true;
  var captionH = 0, captionPos = "", tailX = "";
  // Zjednodušený režim (tlačítko v index.html) smyčku úplně zastaví, ať pomalá TV nepočítá animaci
  addEventListener("herna-simple", function () {
    if (running || document.body.classList.contains("simple")) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(loop);
  });
  function loop(now) {
    if (document.body.classList.contains("simple")) { running = false; return; }
    // TV prohlížeče nezvládají 60 fps přes video: 30 fps stačí
    if (now - last < 30) { requestAnimationFrame(loop); return; }
    // #yt-wrap se přepisuje přes innerHTML při změně streamu, takže se připojíme znovu
    var host = document.getElementById("yt-wrap");
    if (host && wrap.parentNode !== host) host.appendChild(wrap);

    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    W = wrap.clientWidth || 900;
    var h = wrap.clientHeight || 300;
    var dpr = 1; // pixel-art, vyšší DPR jen 4× zvětší plochu k překreslení
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, h);
    var floorY = h - CFG.bottomOffset;

    speechTick -= dt;
    if (speechTick <= 0 && !av.speech) {
      if (MONTHLY_STATS.length && showStatNext) {
        av.speech = MONTHLY_STATS[nextStatIndex];
        nextStatIndex = (nextStatIndex + 1) % MONTHLY_STATS.length;
        showStatNext = false;
      } else if (!MONTHLY_STATS.length && Math.random() < 0.15) {
        // Před dodáním souhrnu občas použijeme původní hlášku s akcí.
        var ph = PHRASES[Math.floor(Math.random() * PHRASES.length)];
        av.speech = ph[0].replace(/\{name\}/gi, text("phase-name")).replace(/\{next\}/gi, text("next0-name"));
        doAction(ph[1]);
      } else {
        av.speech = nextTvPhrase();
        showStatNext = true;
      }
      var readingTime = av.speech.trim().split(/\s+/).length * 0.32 + 0.9;
      av.speechTimer = Math.max(CFG.speechDuration, readingTime);
      speechTick = Math.max(CFG.speechMin, av.speechTimer + 1) + Math.random() * CFG.speechExtra;
    }
    if (av.speechTimer > 0 && (av.speechTimer -= dt) <= 0) av.speech = null;

    update(dt);
    var avatarPose = pose();
    if (avatarPose.fullHeight) {
      avatarPose.jump *= Math.max(0, floorY - 43 * U);
    } else {
      avatarPose.jump = Math.min(avatarPose.jump, Math.max(0, floorY - 250));
    }
    if (av.state === "poop" && av.t >= 0.85) {
      var pileX = Math.max(17, Math.min(W - 17, av.x - av.facing * 28));
      part(pileX - 13, floorY - 5, 26, 5, "#643919");
      part(pileX - 9, floorY - 10, 18, 5, "#875026");
      part(pileX - 4, floorY - 15, 10, 5, "#a86837");
    }
    if (av.state === "pee") drawPee(floorY, avatarPose);
    drawAvatar(floorY, avatarPose);
    puffs.forEach(function (p) {
      ctx.fillStyle = "rgba(130,165,55," + Math.min(0.55, p.life * 0.4) + ")";
      ctx.beginPath(); ctx.arc(p.x, floorY + p.y, p.r, 0, Math.PI * 2); ctx.fill();
    });
    drawBall(floorY);

    var speech = av.speech || "";
    if (captionText.textContent !== speech) {
      captionText.replaceChildren();
      if (speech) {
        var effectStep = 1 + Math.floor(Math.random() * (captionEffects.length - 1));
        lastCaptionEffect = (lastCaptionEffect + effectStep) % captionEffects.length;
        caption.dataset.effect = captionEffects[lastCaptionEffect];
        var words = speech.split(/(\s+)/);
        var wordCount = words.filter(function (part) { return /\S/.test(part); }).length;
        var delay = Math.min(60, 560 / Math.max(1, wordCount - 1));
        var wordIndex = 0;
        words.forEach(function (part) {
          if (!/\S/.test(part)) {
            captionText.append(part);
            return;
          }
          var word = document.createElement("span");
          word.className = "avatar-caption-word";
          word.textContent = part;
          word.style.setProperty("--word-delay", (wordIndex++ * delay) + "ms");
          captionText.appendChild(word);
        });
      } else {
        delete caption.dataset.effect;
      }
      captionH = caption.offsetHeight; // měřit jen při změně textu, ne každý snímek
    }
    if (speech) {
      var headHeight = av.state === "crawl" ? 22 * U : 41 * U;
      var speakerX = av.x;
      if (av.state === "rest-lie" || av.state === "rest-rise" || av.state === "rest-drink") {
        headHeight = (avatarPose.hip + 30 * Math.cos(avatarPose.rot)) * U;
        speakerX += 16 * U * Math.sin(avatarPose.rot);
      }
      var above = CFG.bottomOffset + headHeight + avatarPose.jump + 12;
      var below = above + captionH > h - 10 && avatarPose.jump > captionH + 20;
      caption.classList.toggle("below-avatar", below);
      var bottom = Math.round(below ? CFG.bottomOffset + avatarPose.jump - 12 : above);
      var bubbleWidth = Math.min(420, W - 24);
      var bubbleLeft = Math.round(Math.max(12, Math.min(W - 12 - bubbleWidth, speakerX - bubbleWidth / 2)));
      // transform místo left/bottom = jen kompozice, žádný layout každý snímek
      var pos = "translate(" + bubbleLeft + "px," + (below ? "calc(100% - " + bottom + "px)" : -bottom + "px") + ")";
      if (pos !== captionPos) caption.style.transform = captionPos = pos;
      var tx = Math.round(speakerX - bubbleLeft) + "px";
      if (tx !== tailX) caption.style.setProperty("--tail-x", tailX = tx);
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
