'use strict';
// Revolutionernas tid – history 1700–1900 for åk 7–9. The content and the stations; core.js is the engine.
// Translations of real sources are our own. Sources marked "övningskälla" are written for the app and say so.

// ---------- content ----------

// Timeline: [year, event, one line of context]. Every year appears once.
const EVENTS = [
  [1748, 'Montesquieu ger ut ”Om lagarnas anda”', 'Montesquieu ville dela makten i en lagstiftande, en verkställande och en dömande del.'],
  [1751, 'Första bandet av den franska Encyklopedin ges ut', 'Diderot och d’Alembert ville samla all kunskap – ett av upplysningens stora projekt.'],
  [1762, 'Rousseau ger ut ”Samhällskontraktet”', 'Rousseau menade att makten ska komma från folket.'],
  [1766, 'Sverige får en tryckfrihetsförordning', 'Den skyddade tryckfriheten och gav rätt att läsa myndigheternas handlingar – tidigt i världen.'],
  [1769, 'James Watt tar patent på sin förbättrade ångmaskin', 'Watts maskin slösade mindre bränsle och blev fabrikernas kraftkälla.'],
  [1773, 'Bostons tebjudning: kolonister vräker te i hamnen', 'En protest mot brittiska skatter som kolonisterna inte fått vara med och besluta om.'],
  [1776, 'USA:s självständighetsförklaring', 'Tretton kolonier förklarade sig fria från Storbritannien den 4 juli 1776.'],
  [1787, 'USA:s författning skrivs', 'Den bygger på maktdelning, som Montesquieu föreslagit.'],
  [1789, 'Bastiljen stormas i Paris', 'Den 14 juli 1789 räknas som starten på franska revolutionen.'],
  [1792, 'Frankrike blir republik', 'Kungadömet avskaffades i september 1792.'],
  [1793, 'Ludvig XVI avrättas', 'Kungen dömdes för förräderi och giljotinerades i januari 1793.'],
  [1799, 'Napoleon tar makten i Frankrike genom en statskupp', 'Revolutionens oroliga år slutade med en general vid makten.'],
  [1804, 'Napoleon kröner sig till kejsare', 'Elva år efter kungens avrättning hade Frankrike en kejsare.'],
  [1809, 'Sverige förlorar Finland och får en ny regeringsform', 'Regeringsformen 1809 delade makten mellan kungen och riksdagen.'],
  [1825, 'Världens första allmänna järnväg med ånglok öppnas i England', 'Linjen gick mellan Stockton och Darlington.'],
  [1827, 'Laga skifte införs i Sverige', 'Böndernas jord samlades, och många byar splittrades när gårdar flyttades ut.'],
  [1842, 'Folkskolan införs i Sverige', 'Varje socken skulle ha en skola – fler barn lärde sig läsa och skriva.'],
  [1846, 'Skråna avskaffas i Sverige', 'Fler fick starta hantverk och fabriker. Full näringsfrihet kom 1864.'],
  [1848, 'Marx och Engels ger ut ”Kommunistiska manifestet”', 'Samma år gick revolutioner över stora delar av Europa.'],
  [1856, 'De första järnvägarna i Sverige öppnas', 'Bland annat sträckan Malmö–Lund.'],
  [1862, 'USA:s Homestead Act lovar nybyggare jord', '160 acres, cirka 65 hektar, för den som brukade jorden i fem år.'],
  [1865, 'Slaveriet avskaffas i hela USA', 'Det skedde när inbördeskriget 1861–1865 var slut.'],
  [1866, 'Ståndsriksdagen ersätts av en tvåkammarriksdag', 'Men bara män med viss inkomst eller förmögenhet fick rösta.'],
  [1867, 'Nödåren börjar: missväxt och svält i Sverige', 'Nödåren 1867–1869 fick utvandringen till Amerika att ta fart.'],
  [1879, 'Sundsvallsstrejken', 'Sågverksarbetare strejkade mot sänkta löner, och militär sattes in.'],
  [1889, 'Socialdemokratiska arbetarepartiet bildas', 'Arbetarrörelsen fick ett eget parti.'],
  [1898, 'LO, Landsorganisationen, bildas', 'Fackförbunden gick samman för att stå starkare.'],
  [1909, 'Riksdagen beslutar om allmän rösträtt för män', 'Kvinnor fick rösträtt 1919 och röstade första gången 1921.'],
];

// Chains: the links in order (cause first) and why they hang together
const CHAINS = [
  [['James Watt förbättrar ångmaskinen', 'Fabriker kan drivas med kol i stället för vattenkraft', 'Fabrikerna kan byggas i städerna, inte bara vid forsar', 'Människor flyttar från landet till staden för att arbeta'],
    'Vattenhjul kräver forsar. Ångmaskinen gjorde fabriken fri från platsen – och arbetarna flyttade dit fabrikerna låg.'],
  [['Freden, vaccinet och potatisen', 'Befolkningen i Sverige växer snabbt', 'Det finns inte jord till alla bondbarn', 'Många blir torpare, statare, pigor och drängar'],
    '”Freden, vaccinet och potäterna” skrev Esaias Tegnér om befolkningsökningen. Jorden räckte inte till alla, och de egendomslösa blev allt fler.'],
  [['Missväxt under nödåren 1867–1869', 'Svält och dyr mat', 'Utvandringen till Amerika ökar kraftigt', 'Många familjer splittras över Atlanten'],
    'När skörden slog fel fanns ingen buffert. Amerika blev en utväg – och den som reste såg ofta aldrig sin familj igen.'],
  [['Järnvägar byggs över Sverige', 'Varor och människor fraktas snabbt och billigt', 'Industrier växer upp längs banorna', 'Nya stationssamhällen växer fram'],
    'Där tåget stannade lönade det sig att bygga sågverk, mejerier och verkstäder. Många svenska orter började som stationer.'],
  [['Långa arbetsdagar och låga löner i fabrikerna', 'Arbetare går samman i fackföreningar', 'Strejker och krav på kortare arbetstid', 'Lag om åtta timmars arbetsdag (1919)'],
    'En arbetare ensam kunde bytas ut. Tillsammans kunde de strejka och förhandla – och till slut ändrades lagen.'],
  [['Upplysningens idéer om förnuft och lika rättigheter', 'Kritik mot kungens envälde och ståndens privilegier', 'Franska revolutionen bryter ut 1789', 'Idéer om medborgarnas rättigheter sprids i Europa'],
    'Idéerna kom först, i böcker och samtal. När krisen kom fanns det ord för vad man krävde.'],
  [['Frankrike har enorma statsskulder', 'Kungen kallar in generalständerna 1789', 'Tredje ståndet utropar sig till nationalförsamling', 'Kungens envälde bryts'],
    'Kungen behövde pengar och var tvungen att fråga stånden. Tredje ståndet tog chansen att kräva makt.'],
  [['Storbritannien beskattar sina amerikanska kolonier', 'Kolonisterna protesterar: ingen beskattning utan representation', 'Krig bryter ut mellan kolonierna och Storbritannien 1775', 'Självständighetsförklaringen 1776'],
    'Kolonisterna betalade skatt men hade ingen röst i parlamentet i London. Protesterna blev krig, och kriget blev en ny stat.'],
  [['Slavarbete på plantager i amerikanska södern', 'Billig bomull skeppas till Storbritannien', 'Textilfabriker massproducerar tyg', 'Billiga tyger säljs över hela världen'],
    'Den brittiska textilindustrin byggde på bomull som slavar odlat. Industrialiseringen och slavhandeln hängde ihop.'],
  [['Folkskolan införs 1842', 'Fler kan läsa och skriva', 'Tidningar och föreningsblad når fler', 'Folkrörelserna kan sprida sina idéer'],
    'Den som kan läsa kan också ta del av nya idéer. Läskunnigheten var en förutsättning för folkrörelsernas tidningar.'],
  [['Laga skifte samlar böndernas jord', 'Gårdar flyttas ut och byarna splittras', 'Jordbruket blir effektivare', 'Färre arbetare behövs på landet'],
    'Med jorden samlad kunde varje bonde bestämma själv och odla mer. Men den som inte ägde jord fick allt svårare att få arbete.'],
  [['Emigranter skriver Amerikabrev hem', 'Släkt och grannar får veta om jord och arbete', 'Fler från samma bygd följer efter', 'Svenska bygder växer fram, till exempel i Minnesota'],
    'Den som visste någon på andra sidan vågade lättare resa. Så kom hela bygder från Sverige att flytta till samma trakt.'],
  [['Ångfartyg ersätter segelfartyg över Atlanten', 'Resan blir kortare och säkrare', 'Fler vågar och har råd att resa', 'Utvandringen växer'],
    'Med segelfartyg kunde resan ta en till tre månader. Med ångfartyg tog den ett par veckor.'],
  [['Mycket brännvin dricks, och supandet skapar fattigdom', 'Nykterhetsrörelsen växer', 'Föreningar och studiecirklar startas', 'Vanliga människor lär sig mötesordning och demokrati'],
    'Folkrörelserna kallas ”demokratins skola”: där lärde sig många att hålla möten, rösta och föra protokoll.'],
  [['Kyrkan förbjuder väckelserörelsens egna möten', 'Erik-Janssonisterna lämnar Sverige 1846', 'De grundar Bishop Hill i Illinois', 'Fler väckelsekristna följer efter till Amerika'],
    'Konventikelplakatet förbjöd religiösa möten utan präst fram till 1858. I Amerika rådde religionsfrihet.'],
  [['Sverige förlorar kriget mot Ryssland 1808–1809', 'Kung Gustav IV Adolf avsätts', 'Regeringsformen 1809 delar makten mellan kung och riksdag'],
    'Nederlaget och förlusten av Finland gjorde kungen omöjlig. Den nya grundlagen skulle hindra att en kung fick all makt igen.'],
  [['Arbetare utan inkomst nog får inte rösta', 'Arbetarrörelsen och liberalerna kräver allmän rösträtt', 'Riksdagen beslutar om allmän rösträtt för män 1909'],
    'Med möten, namninsamlingar och en folkriksdag 1893 pressades riksdagen. Kvinnorna fick vänta till 1919.'],
];

// Sources. [[…]] marks a part that can be tapped. real: a real text in our own translation.
const SOURCES = {
  usa: { real: true, cap: 'USA:s självständighetsförklaring, 4 juli 1776',
    text: 'Vi anser dessa sanningar vara självklara: [[att alla människor är skapade lika]], [[att de av sin Skapare har fått vissa rättigheter som inte kan tas ifrån dem]], [[och att bland dessa finns liv, frihet och strävan efter lycka.]]' },
  fra: { real: true, cap: 'Deklarationen om människans och medborgarens rättigheter, Frankrike, 26 augusti 1789',
    text: '[[Människorna föds och förblir fria och lika i rättigheter.]] [[Sociala skillnader får bara grunda sig på det gemensamma bästa.]]' },
  gouges: { real: true, cap: 'Olympe de Gouges, Deklarationen om kvinnans och medborgarinnans rättigheter, 1791',
    text: '[[Kvinnan föds fri]] [[och förblir lika med mannen i rättigheter.]] [[Sociala skillnader får bara grunda sig på det gemensamma bästa.]]' },
  kant: { real: true, cap: 'Immanuel Kant, ”Svar på frågan: Vad är upplysning?”, 1784',
    text: '[[Upplysning är människans utträde ur hennes självförvållade omyndighet.]] [[Omyndighet är oförmågan att använda sitt förstånd utan någon annans ledning.]] [[Sapere aude! Ha mod att använda ditt eget förstånd!]]' },
  smith: { real: true, cap: 'Adam Smith, ”Nationernas välstånd”, 1776',
    text: 'Det är inte tack vare slaktarens, bryggarens eller bagarens välvilja som vi kan vänta oss vår middag, utan tack vare att de ser till sitt eget intresse.' },
  marx: { real: true, cap: 'Karl Marx och Friedrich Engels, ”Kommunistiska manifestet”, 1848',
    text: '[[Proletärerna har ingenting att förlora utom sina bojor.]] [[De har en värld att vinna.]] [[Proletärer i alla länder, förena er!]]' },
  brev: { cap: 'Brev från Minnesota till föräldrarna i Småland, 1882',
    text: '[[Kära far och mor!]] [[Här äter vi vetebröd varje dag]] och [[jorden är svart och fet.]] [[Nu har jag 160 acres egen jord]] – mer än hela byn hemma. [[Vintern var hård och två av grannens barn dog i feber, men det är inget att oroa sig för.]] [[Säg till Anders att han borde komma hit.]]' },
  annons: { cap: 'Annons från ett emigrantbolag i en svensk tidning, 1880-talet',
    text: '[[Billigaste resan till Amerika!]] [[Med snabba ångare från Göteborg.]] [[Arbete åt alla och löner tre gånger högre än i Sverige.]] [[Biljetter säljes hos vår agent i varje stad.]]' },
  regler: { cap: 'Ordningsregler för en textilfabrik, 1870-talet',
    text: '[[Arbetstiden är kl. 6 till kl. 19, med en timmes middagsrast.]] [[Den som kommer för sent förlorar en halv dags lön.]] [[Det är förbjudet att tala under arbetet.]] [[Disponenten avgör alla tvister.]]' },
  husf: { cap: 'Rad ur en husförhörslängd, en socken i Värmland',
    text: 'Per Olsson, torpare. [[Född 1841.]] [[Läser: försvarligt.]] [[Utflyttad till Nordamerika 1869.]]' },
  minne: { cap: 'Minnen nedskrivna 1935 av en kvinna som arbetade på en fabrik på 1880-talet',
    text: '[[Jag var tolv år när jag började i fabriken.]] [[Vi arbetade tolv timmar om dagen.]] [[Förmannen var sträng men rättvis.]] [[Jag minns att vi sjöng för att hålla oss vakna.]]' },
};

// Source tasks: tap (ans = the index of the part, or several) or choice (a = [right, wrong, wrong, wrong])
const SOURCE_TASKS = [
  { s: 'usa', q: 'Tryck på den del som tydligast uttrycker upplysningens idé om jämlikhet.', ans: [0], why: 'Att alla människor är skapade lika betyder att ingen föds till att stå över någon annan – en tanke som utmanade kungar och adel.' },
  { s: 'usa', q: 'Thomas Jefferson, som skrev det mesta av texten, ägde själv slavar. Vad säger det om källan?', a: ['Att ”alla människor” i praktiken inte gällde alla', 'Att texten är en förfalskning', 'Att slaveriet redan var förbjudet i USA', 'Att Jefferson inte kan ha skrivit texten'], why: 'Orden var stora, men slaveriet fanns kvar i USA till 1865. En källa kan visa tidens ideal utan att visa hur verkligheten såg ut.' },
  { s: 'fra', q: 'Tryck på den mening som riktar sig mot adelns och prästernas särskilda rättigheter.', ans: [1], why: 'Skillnader får bara finnas om de gynnar alla – inte för att man föds adlig. Det angrep ståndssamhällets privilegier.' },
  { s: 'fra', q: 'Vilka i det gamla franska samhället förlorade mest på den här texten?', a: ['Adeln och prästerna', 'Bönderna', 'Borgarna i städerna', 'Hantverkarna'], why: 'Första och andra ståndet hade privilegier, till exempel frihet från viktiga skatter. Tredje ståndet – alla andra – vann på jämlikhet inför lagen.' },
  { s: 'gouges', q: 'Jämför med 1789: ”Människorna föds och förblir fria och lika i rättigheter.” Vad har Olympe de Gouges gjort?', a: ['Skrivit om texten så att den uttryckligen gäller kvinnor', 'Översatt texten till engelska', 'Tagit avstånd från revolutionens idéer', 'Krävt att kungen ska få tillbaka sin makt'], why: 'Hon härmade deklarationen ord för ord för att visa att rättigheterna i praktiken bara gällde män. Hon avrättades 1793.' },
  { s: 'gouges', q: 'Tryck på den del som kräver jämställdhet mellan könen.', ans: [1], why: '”Lika med mannen i rättigheter” – det var ett radikalt krav. Kvinnor fick inte rösta i Frankrike förrän 1944.' },
  { s: 'kant', q: 'Tryck på upplysningens motto, så som Kant formulerar det.', ans: [2], why: '”Sapere aude” är latin för ”våga veta”. Tänk själv – lita inte bara på vad kyrkan eller makthavarna säger.' },
  { s: 'kant', q: 'Vilken sorts ”ledning” ville Kant att människor skulle klara sig utan?', a: ['Kyrkan och makthavare som talar om vad man ska tro', 'Lärare som lär ut läsning', 'Ångmaskiner som ersätter handkraft', 'Kolonierna i Amerika'], why: 'Upplysningen ville att människan skulle använda sitt förnuft i stället för att lyda auktoriteter utan att fråga.' },
  { s: 'smith', q: 'Vilken idé uttrycker Adam Smith här?', a: ['Människors egenintresse får marknaden att fungera', 'Staten ska bestämma alla priser', 'Hantverkare borde arbeta gratis', 'Handel mellan länder är skadlig'], why: 'Bagaren bakar för att tjäna pengar – och vi får bröd. Smith räknas som den ekonomiska liberalismens fader.' },
  { s: 'marx', q: 'Tryck på den mening som är en direkt uppmaning till handling.', ans: [2], why: '”Förena er!” är en uppmaning. Manifestet ville att arbetare i alla länder skulle gå samman.' },
  { s: 'marx', q: 'Vad är det här för slags källa?', a: ['En politisk skrift som vill övertyga', 'En neutral beskrivning av fabriksarbete', 'Ett privat brev', 'En lagtext'], why: 'Manifestet skrevs för att vinna anhängare. Det har en tydlig tendens – det är därför det är en bra källa till idéerna, inte till hur fabrikerna faktiskt såg ut.' },
  { s: 'brev', q: 'Tryck på den del som visar att livet inte bara var lätt – fast skrivaren tonar ned det.', ans: [4], why: 'Döden i grannfamiljen nämns, men viftas bort. Den som rest ville gärna att resan skulle verka värd det.' },
  { s: 'brev', q: 'Varför kan brevet ge en för ljus bild av Amerika?', a: ['Skrivaren vill visa att resan var värd det', 'Brevet är skrivet många år efteråt', 'Skrivaren har skrivit av en tidning', 'Brev från den tiden är alltid förfalskade'], why: 'Det är tendens: den som lämnat allt vill inte gärna erkänna att det gick dåligt. Brevet kan ändå visa vad som lockade.' },
  { s: 'brev', q: '160 acres är cirka 65 hektar. Vilken amerikansk lag gav nybyggare så mycket jord?', a: ['Homestead Act (1862)', 'Självständighetsförklaringen (1776)', 'Konventikelplakatet', 'Laga skifte (1827)'], why: 'Homestead Act gav 160 acres till den som brukade jorden i fem år. Det lockade många fattiga från Sverige.' },
  { s: 'annons', q: 'Tryck på det påstående som är svårast att lita på.', ans: [2], why: 'Bolaget tjänade på varje biljett. ”Arbete åt alla” gick inte att kontrollera för den som läste annonsen i Sverige.' },
  { s: 'annons', q: 'Vilket källkritiskt kriterium är viktigast att tänka på här?', a: ['Tendens – avsändaren vill sälja något', 'Tidssamband – den är skriven långt efteråt', 'Beroende – den bygger på en annan källa', 'Äkthet – den kan vara en förfalskning'], why: 'En annons vill få dig att köpa. Det är tendens: avsändaren har ett intresse av vad du tror.' },
  { s: 'regler', q: 'Hur många timmar arbetade man per dag enligt reglerna?', a: ['12 timmar', '13 timmar', '10 timmar', '8 timmar'], why: 'Kl. 6 till kl. 19 är 13 timmar. Minus en timmes middagsrast blir det 12 timmars arbete – sex dagar i veckan var vanligt.' },
  { s: 'regler', q: 'Du vill veta hur arbetarna själva upplevde fabriken. Hur användbar är källan?', a: ['Begränsad – reglerna skrevs av ägarna, inte av arbetarna', 'Mycket – den är skriven av arbetarna', 'Inte alls – regler säger inget om historien', 'Mycket – den är helt opartisk'], why: 'Relevansen beror på frågan. Reglerna visar bra vad ägarna krävde, men inte vad arbetarna kände.' },
  { s: 'regler', q: 'Tryck på den regel som tydligast visar vem som hade makten i fabriken.', ans: [3, 1], why: 'Disponenten – fabrikens chef – avgjorde allt, och han kunde dra av lön. Arbetarna hade ingen att vända sig till.' },
  { s: 'husf', q: 'Prästen skrev husförhörslängden för att hålla ordning i socknen, inte för att berätta något. Vad kallas en sådan källa?', a: ['En kvarleva', 'En berättande källa', 'En förfalskning', 'En propagandaskrift'], why: 'En kvarleva är en rest från tiden som inte skrevs för att berätta något. Den har ofta liten tendens.' },
  { s: 'husf', q: 'Tryck på den uppgift som kan kopplas till nödåren 1867–1869.', ans: [2], why: 'Per Olsson flyttade till Nordamerika 1869 – nödårens sista år, då utvandringen var stor.' },
  { s: 'minne', q: 'Vilket källkritiskt kriterium gör källan svagast?', a: ['Tidssamband – hon skriver omkring 50 år efteråt', 'Äkthet – texten är säkert falsk', 'Beroende – hon har skrivit av någon', 'Tendens – hon vill sälja biljetter'], why: 'Minnen bleknar och färgas av det man varit med om senare. Ju längre tid mellan händelse och källa, desto mer osäker.' },
  { s: 'minne', q: 'Tryck på den mening som mest är en värdering, inte ett faktum.', ans: [2], why: '”Sträng men rättvis” är hennes bedömning. Antal år och timmar är uppgifter som går att jämföra med andra källor.' },
  { q: 'Ett brev sägs vara från 1789, men papperet tillverkades först på 1850-talet. Vilket kriterium gäller?', a: ['Äkthet', 'Tidssamband', 'Beroende', 'Tendens'], why: 'Äkthet: är källan vad den utger sig för att vara? Här kan den inte vara från 1789.' },
  { q: 'Två tidningar berättar om Bastiljen med exakt samma ord. Båda har fått nyheten från samma brev. Vilket kriterium gäller?', a: ['Beroende', 'Äkthet', 'Tendens', 'Tidssamband'], why: 'Beroende: två källor som bygger på samma ursprung är egentligen bara en.' },
  { q: 'En general skriver om ett slag i sina memoarer 30 år efter kriget. Vilket kriterium är mest osäkert?', a: ['Tidssamband', 'Äkthet', 'Beroende', 'Relevans'], why: 'Tidssamband: lång tid efteråt minns man sämre – och generalen vill kanske framstå i god dager, vilket också är tendens.' },
  { q: 'En fabriksägare skriver en broschyr om hur bra arbetarna har det i hans fabrik. Vilket kriterium är viktigast?', a: ['Tendens', 'Tidssamband', 'Äkthet', 'Beroende'], why: 'Tendens: ägaren har ett intresse av att fabriken ser bra ut.' },
];

// Push or pull: [text, 'push' | 'pull', why]
const EMIG = [
  ['Missväxt och svält under nödåren 1867–1869', 'push', 'Svälten drev ut – efter nödåren tog utvandringen fart på allvar.'],
  ['Många syskon och för lite jord att ärva', 'push', 'Befolkningen växte snabbare än jorden räckte till.'],
  ['Låga löner som dräng eller piga', 'push', 'Den som arbetade åt andra på landet tjänade ofta mest mat och husrum.'],
  ['Väckelsekristna får inte hålla egna möten (före 1858)', 'push', 'Konventikelplakatet förbjöd religiösa möten utan präst – en del reste för att få tro fritt.'],
  ['Bara män med inkomst eller förmögenhet får rösta', 'push', 'Före rösträttsreformen 1909 kunde fattiga män inte rösta till andra kammaren – och inga kvinnor alls.'],
  ['Ett ståndssamhälle där det är svårt att ta sig uppåt', 'push', 'Den som föddes fattig blev ofta kvar där.'],
  ['Torpare och statare äger inte sin egen jord', 'push', 'De brukade någon annans jord – drömmen om en egen gård var svår att nå hemma.'],
  ['Befolkningen växer snabbare än jordbruket hinner med', 'push', 'Fler munnar att mätta, men inte mer jord.'],
  ['Pigor och drängar är bundna till sin husbonde ett år i taget', 'push', 'Tjänstefolket var bundet till sin husbonde ett år i taget.'],
  ['Nästan gratis jord genom Homestead Act (1862)', 'pull', '160 acres till den som brukade jorden i fem år – en gård större än de flesta i Sverige.'],
  ['Högre löner i städer som Chicago', 'pull', 'Industrin i amerikanska städer behövde arbetare.'],
  ['Amerikabrev från släktingar som redan rest', 'pull', 'Breven lockade – även om de inte alltid berättade hela sanningen.'],
  ['Förbetalda biljetter skickade av släkt i Amerika', 'pull', 'Många kunde resa för att någon där borta betalade.'],
  ['Religionsfrihet för alla trosriktningar', 'pull', 'I USA fick man tro och samlas som man ville.'],
  ['Svensktalande bygder i Minnesota och Illinois', 'pull', 'Där fanns svenska kyrkor, tidningar och grannar.'],
  ['Arbete på järnvägsbyggen i Mellanvästern', 'pull', 'Järnvägarna byggdes ut och behövde mycket folk.'],
  ['Inga adliga privilegier och inget ståndssamhälle', 'pull', 'Många upplevde att man kunde bli något oavsett var man föddes.'],
  ['Snabbare och billigare resor med ångfartyg', 'pull', 'Resan blev kortare och säkrare – det gjorde steget lättare.'],
];

// Then and now: [text, '1800' | '1900' | 'nu', why]
const ERAS = [
  ['Riksdagen består av fyra stånd: adel, präster, borgare och bönder.', '1800', 'Ståndsriksdagen fanns kvar till 1866.'],
  ['Skråna bestämmer vem som får arbeta som hantverkare i städerna.', '1800', 'Skråna avskaffades 1846.'],
  ['Det finns ingen folkskola. Prästen förhör läsningen vid husförhör.', '1800', 'Folkskolan infördes 1842.'],
  ['Nio av tio svenskar bor på landsbygden.', '1800', 'Omkring 1800 bodde bara ungefär var tionde svensk i en stad.'],
  ['Det finns inga järnvägar – man reser till fots, med häst eller med båt.', '1800', 'De första järnvägarna i Sverige öppnades 1856.'],
  ['Talgljus och brasan lyser upp de flesta hem när det är mörkt.', '1800', 'Fotogenlampan kom först i mitten av 1800-talet.'],
  ['Riksdagen har två kamrar, men bara män med viss inkomst får rösta.', '1900', 'Tvåkammarriksdagen kom 1866. Allmän rösträtt för män beslutades 1909, för kvinnor 1919.'],
  ['Järnvägar binder ihop landet, och stationssamhällen växer.', '1900', 'Stambanorna byggdes från 1850-talet och framåt.'],
  ['Hundratusentals svenskar har redan utvandrat till Amerika.', '1900', 'Utvandringen var störst mellan 1860-talet och 1910-talet.'],
  ['Fackföreningar, frikyrkor och nykterhetsföreningar har många medlemmar.', '1900', 'Folkrörelserna växte snabbt under slutet av 1800-talet.'],
  ['Arbetsdagar på tio till tolv timmar är vanliga i fabrikerna.', '1900', 'Åtta timmars arbetsdag blev lag först 1919.'],
  ['Socialdemokraterna och LO är nybildade.', '1900', 'Partiet bildades 1889 och LO 1898.'],
  ['Fotogenlampan lyser upp de flesta hem; elektriskt ljus finns mest i städerna.', '1900', 'Elen nådde landsbygden först under 1900-talets första halva.'],
  ['Alla medborgare som fyllt 18 år får rösta i riksdagsvalet.', 'nu', 'Rösträttsåldern är 18 år sedan 1970-talet.'],
  ['Bara ett par procent av de sysselsatta arbetar i jordbruket.', 'nu', 'Från de allra flesta omkring 1800 till ett par procent i dag – en av de största förändringarna.'],
  ['Skolplikten är tio år, från förskoleklass till årskurs 9.', 'nu', 'Förskoleklassen blev obligatorisk 2018.'],
  ['Fler flyttar till Sverige än från Sverige.', 'nu', 'På 1800-talet var det tvärtom – Sverige var ett utvandrarland.'],
  ['En vanlig arbetsvecka är enligt lagen högst 40 timmar.', 'nu', 'Arbetstidslagen säger 40 timmar i veckan som huvudregel.'],
  ['Nästan nio av tio svenskar bor i tätorter.', 'nu', 'Urbaniseringen vände på siffrorna från 1800.'],
];
const ERA_NAME = { 1800: 'omkring 1800', 1900: 'omkring 1900', nu: 'i dag' };

// The final quiz: [question, right, wrong, wrong, wrong, why]
const BANK = [
  ['Vilket år stormades Bastiljen i Paris?', '1789', '1776', '1799', '1815', 'Den 14 juli 1789 – franska revolutionens symboliska början.'],
  ['Vem förbättrade ångmaskinen så att den passade för fabriker?', 'James Watt', 'Thomas Edison', 'Isaac Newton', 'Adam Smith', 'Watts patent från 1769 gav en ångmaskin som slösade mycket mindre kol.'],
  ['Vem skrev det mesta av USA:s självständighetsförklaring 1776?', 'Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'Napoleon Bonaparte', 'Jefferson blev senare USA:s tredje president.'],
  ['Vilket land industrialiserades först?', 'Storbritannien', 'Sverige', 'Frankrike', 'Ryssland', 'Kol, järn, kapital, kolonier och nya maskiner gjorde Storbritannien först, från mitten av 1700-talet.'],
  ['Vad kallas åren 1867–1869 i Sverige?', 'Nödåren', 'Frihetstiden', 'Stormaktstiden', 'Gustavianska tiden', 'Missväxt gav svält, och utvandringen till Amerika tog fart.'],
  ['Ungefär hur många svenskar utvandrade till Nordamerika 1850–1930?', 'Drygt en miljon', 'Omkring 50 000', 'Omkring 10 miljoner', 'Omkring 200 000', 'Drygt en miljon människor – från ett land som år 1900 hade drygt fem miljoner invånare.'],
  ['Vilken amerikansk lag från 1862 gav nybyggare jord?', 'Homestead Act', 'Boston Tea Act', 'Factory Act', 'Bill of Rights', '160 acres, cirka 65 hektar, till den som brukade jorden i fem år.'],
  ['Vilka tre ord sammanfattar franska revolutionens ideal?', 'Frihet, jämlikhet, broderskap', 'Gud, kung, fosterland', 'Fred, bröd, jord', 'Förnuft, ordning, arbete', 'På franska: liberté, égalité, fraternité.'],
  ['Vilka skrev ”Kommunistiska manifestet” 1848?', 'Karl Marx och Friedrich Engels', 'Voltaire och Rousseau', 'Adam Smith och James Watt', 'Jefferson och Franklin', 'Manifestet blev socialismens mest kända skrift.'],
  ['Vem skrev ”Samhällskontraktet” 1762?', 'Jean-Jacques Rousseau', 'Montesquieu', 'Immanuel Kant', 'Karl Marx', 'Rousseau menade att makten ska utgå från folkets gemensamma vilja.'],
  ['Montesquieu ville dela statens makt i tre delar. Vilka?', 'Lagstiftande, verkställande och dömande', 'Kung, kyrka och adel', 'Armé, flotta och polis', 'Stad, land och kolonier', 'Maktdelningen ska hindra att någon får all makt – den finns i USA:s författning från 1787.'],
  ['Hur dog Ludvig XVI?', 'Han avrättades med giljotin 1793', 'Han dog i strid mot Napoleon', 'Han flydde och dog i England', 'Han dog av ålder 1815', 'Kungen dömdes för förräderi och avrättades i januari 1793.'],
  ['Vilken ideologi betonar individens frihet och fri marknad?', 'Liberalism', 'Socialism', 'Konservatism', 'Feodalism', 'Liberalismen växte fram ur upplysningen – Adam Smith och John Locke är två namn.'],
  ['Vilken ideologi vill bevara traditioner och bara förändra försiktigt?', 'Konservatism', 'Liberalism', 'Socialism', 'Kommunism', 'Edmund Burke kritiserade franska revolutionen redan 1790 för att den rev allt på en gång.'],
  ['Vilken ideologi vill minska klassklyftorna och ge arbetarna makt över produktionen?', 'Socialism', 'Liberalism', 'Konservatism', 'Merkantilism', 'Socialismen växte fram som svar på industrisamhällets villkor.'],
  ['Vad var Sundsvallsstrejken 1879?', 'En stor strejk bland sågverksarbetare', 'Ett uppror mot kungen', 'En protest mot järnvägen', 'En strejk bland lärare', 'Arbetarna protesterade mot sänkta löner. Militär sattes in och strejken bröts.'],
  ['Vilket parti bildades i Sverige 1889?', 'Socialdemokratiska arbetarepartiet', 'Moderaterna', 'Centerpartiet', 'Miljöpartiet', 'Partiet bildades av fackföreningar och arbetarföreningar.'],
  ['Vilka var de tre stora folkrörelserna i 1800-talets Sverige?', 'Väckelserörelsen, nykterhetsrörelsen och arbetarrörelsen', 'Adeln, prästerna och borgarna', 'Skråna, gillena och hansan', 'Liberalerna, kungen och armén', 'De kallas demokratins skola: där lärde sig vanligt folk att organisera sig.'],
  ['Vad var en statare?', 'En lantarbetare som fick lön mest i mat och bostad', 'En ämbetsman i staten', 'En ägare av en storgård', 'En soldat i armén', '”Staten” var lönen i natura: säd, mjölk, ved och bostad på godset.'],
  ['Vad var särskilt med Sveriges tryckfrihetsförordning 1766?', 'Den var en av världens första lagar om tryckfrihet', 'Den förbjöd alla tidningar', 'Den gav kvinnor rösträtt', 'Den införde folkskolan', 'Den gav också rätt att läsa myndigheternas handlingar – offentlighetsprincipen.'],
  ['Vilka var ståndsriksdagens fyra stånd?', 'Adel, präster, borgare och bönder', 'Kung, adel, präster och bönder', 'Adel, soldater, borgare och torpare', 'Präster, lärare, bönder och arbetare', 'Ståndsriksdagen fanns kvar till 1866.'],
  ['När ersattes ståndsriksdagen av en tvåkammarriksdag?', '1866', '1809', '1909', '1921', 'Representationsreformen 1866 – men rösträtten krävde fortfarande inkomst eller förmögenhet.'],
  ['Vem tog makten i Frankrike 1799 och kröntes till kejsare 1804?', 'Napoleon Bonaparte', 'Ludvig XVI', 'Robespierre', 'Karl XIV Johan', 'Napoleon spred revolutionens lagar – och krig – över Europa.'],
  ['Vad betyder urbanisering?', 'Att allt fler flyttar till städer', 'Att fabriker flyttar till landet', 'Att man bygger fler kyrkor', 'Att folk flyttar till Amerika', 'Industrialiseringen drog människor till städerna.'],
  ['Vilken råvara byggde de första brittiska textilfabrikerna på?', 'Bomull', 'Järnmalm', 'Silke', 'Lin', 'Mycket av bomullen odlades av slavar i amerikanska södern.'],
  ['Vilka var tredje ståndet i Frankrike före revolutionen?', 'Alla som inte var adel eller präster', 'Bara bönderna', 'Kungens familj', 'Soldaterna', 'Tredje ståndet var den stora majoriteten – från rika borgare till fattiga bönder.'],
];

// ---------- the engine ----------

const G = game({ id: 'revolutionerna', stations: [
  { id: 'tid', max: 5, start: startTid },
  { id: 'kedja', max: 5, start: startKedja },
  { id: 'kalla', max: 6, start: startKalla },
  { id: 'emig', max: 6, start: startEmig },
  { id: 'danu', max: 6, start: startDanu },
  { id: 'quiz', max: 8, start: startQuiz },
] });
const { feedback, finish } = G;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Show the play parts of a screen again (they are hidden when a round ends)
function open(sid) {
  for (const el of $(sid).children) if (!el.matches('h2')) el.hidden = el.dataset.off === '1';
  const r = $(sid + '-res'); if (r) r.innerHTML = '';
}
// End of a round: hide everything but the heading and show the result
function end(sid, got, max, text) {
  for (const el of $(sid).children) if (!el.matches('h2') && !el.classList.contains('result')) el.hidden = true;
  $(sid + '-count').textContent = '';
  finish(sid, got, max, $(sid + '-res'), text);
}
const verdict = (got, max) => got === max ? 'Full pott!' : got >= max * 0.7 ? 'Bra jobbat.' : 'Kör igen – uppgifterna blandas.';

// Drag with a finger or a mouse, or tap: onDrop(target) when let go over one of targets(), onTap() on a tap or a key
function draggable(el, targets, onDrop, onTap) {
  let id = null; let sx = 0; let sy = 0; let moved = false; let over = null; let dragged = false;
  const hit = (e) => targets().find((t) => { const r = t.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; }) || null;
  el.addEventListener('pointerdown', (e) => { if (e.button > 0 || el.disabled) return; id = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false; try { el.setPointerCapture(id); } catch { /* ok */ } });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - sx; const dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) < 8) return;
    moved = true; el.classList.add('dragging'); el.style.transform = `translate(${dx}px,${dy}px)`;
    const t = hit(e); if (t !== over) { over?.classList.remove('over'); over = t; over?.classList.add('over'); }
  });
  const stop = (e) => {
    if (e.pointerId !== id) return; id = null;
    el.classList.remove('dragging'); el.style.transform = ''; over?.classList.remove('over'); over = null;
    if (moved) { dragged = true; const t = e.type === 'pointerup' ? hit(e) : null; if (t) onDrop(t); }
  };
  el.addEventListener('pointerup', stop); el.addEventListener('pointercancel', stop);
  el.addEventListener('click', () => { if (dragged) { dragged = false; return; } onTap?.(); });
}

// One answer among choices, one try, then an explanation either way
function pick(box, answers, onDone) {
  box.innerHTML = ''; let done = false;
  for (const a of shuffle(answers)) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = a;
    b.onclick = () => {
      if (done) return; done = true; const ok = a === answers[0];
      for (const x of box.children) { x.disabled = x !== b && x.textContent !== answers[0]; if (x.textContent === answers[0]) { x.classList.add('right'); x.textContent = '✓ ' + x.textContent; } }
      if (!ok) { b.classList.add('wrong'); b.textContent = '✗ ' + b.textContent; sk('hint'); }
      onDone(ok);
    };
    box.append(b);
  }
}

// ---------- Station 1: the timeline ----------
function startTid() {
  open('tid'); const N = 5; let i = 0; let got = 0; let items = [];
  const list = $('tid-list');
  const draw = () => {
    list.innerHTML = '';
    items.forEach((ev, k) => {
      const li = document.createElement('li'); li.dataset.y = ev[0];
      li.innerHTML = `<span class="grip" aria-hidden="true">⠿</span><span class="txt">${esc(ev[1])}</span><span class="arrows"><button type="button" aria-label="Flytta upp">↑</button><button type="button" aria-label="Flytta ned">↓</button></span>`;
      const [up, down] = li.querySelectorAll('.arrows button');
      up.onclick = () => move(li, -1); down.onclick = () => move(li, +1); up.disabled = k === 0; down.disabled = k === items.length - 1;
      sortable(li); list.append(li);
    });
  };
  const order = () => [...list.children].map((li) => items.find((ev) => String(ev[0]) === li.dataset.y));
  const refreshArrows = () => [...list.children].forEach((li, k, all) => { const [u, d] = li.querySelectorAll('.arrows button'); u.disabled = k === 0; d.disabled = k === all.length - 1; });
  const move = (li, dir) => {
    if (list.classList.contains('locked')) return;
    if (dir < 0 && li.previousElementSibling) list.insertBefore(li, li.previousElementSibling);
    if (dir > 0 && li.nextElementSibling) list.insertBefore(li.nextElementSibling, li);
    refreshArrows(); li.querySelector(dir < 0 ? '.arrows button' : '.arrows button:last-child')?.focus();
  };
  // drag a row up or down; the others make room
  function sortable(li) {
    let id = null; let y0 = 0; let top0 = 0;
    li.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || list.classList.contains('locked') || e.button > 0) return;
      id = e.pointerId; y0 = e.clientY; li.style.transform = ''; top0 = li.getBoundingClientRect().top; li.classList.add('dragging');
      try { li.setPointerCapture(id); } catch { /* ok */ }
    });
    li.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const others = [...list.children].filter((x) => x !== li);
      const idx = others.filter((x) => { const r = x.getBoundingClientRect(); return r.top + r.height / 2 < e.clientY; }).length;
      const cur = [...list.children].indexOf(li);
      if (idx !== cur) { const ref = others[idx] || null; list.insertBefore(li, ref); }
      li.style.transform = ''; const natural = li.getBoundingClientRect().top;
      li.style.transform = `translateY(${top0 + (e.clientY - y0) - natural}px)`;
    });
    const stop = (e) => { if (e.pointerId !== id) return; id = null; li.style.transform = ''; li.classList.remove('dragging'); refreshArrows(); };
    li.addEventListener('pointerup', stop); li.addEventListener('pointercancel', stop);
  }
  const pickEvents = (n, gap) => {
    for (let tries = 0; tries < 200; tries++) {
      const s = shuffle(EVENTS).slice(0, n); const ys = s.map((e) => e[0]).sort((a, b) => a - b);
      if (ys.every((y, k) => k === 0 || y - ys[k - 1] >= gap)) return s;
    }
    return shuffle(EVENTS).slice(0, n);
  };
  const show = () => {
    $('tid-count').textContent = `${i + 1}/${N}`; $('tid-fb').textContent = ''; $('tid-fb').className = 'feedback';
    const n = i < 2 ? 4 : 5; const gap = i < 2 ? 12 : i < 4 ? 5 : 2;
    items = pickEvents(n, gap);
    const sorted = [...items].sort((a, b) => a[0] - b[0]);
    if (items.every((e, k) => e === sorted[k])) items = [items[1], items[0], ...items.slice(2)];   // never already in order
    list.classList.remove('locked'); draw();
    $('tid-check').hidden = false; $('tid-next').hidden = true;
  };
  $('tid-check').onclick = () => {
    const now = order(); const right = [...now].sort((a, b) => a[0] - b[0]); const ok = now.every((e, k) => e === right[k]);
    if (ok) got++; else sk('hint');
    list.classList.add('locked');
    [...list.children].forEach((li, k) => {
      const ev = now[k]; const good = ev === right[k]; li.classList.add(good ? 'ok' : 'bad');
      li.querySelector('.txt').innerHTML = `<span class="yr">${ev[0]}</span>${esc(ev[1])}`;
      li.insertAdjacentHTML('beforeend', `<span class="mark" aria-label="${good ? 'rätt plats' : 'fel plats'}">${good ? '✓' : '✗'}</span>`);
    });
    const story = right.map((e) => `<b>${e[0]}</b> ${esc(e[1])} – ${esc(e[2])}`).join('<br>');
    feedback($('tid-fb'), ok, ok ? `✓ Rätt ordning!<span class="why">${story}</span>` : `✗ Inte riktigt. Så här är ordningen:<span class="why">${story}</span>`);
    $('tid-check').hidden = true; $('tid-next').hidden = false; $('tid-next').textContent = i < N - 1 ? 'Nästa' : 'Se resultatet'; $('tid-next').focus();
  };
  $('tid-next').onclick = () => { i++; if (i < N) show(); else end('tid', got, N, `rätt ordning på första försöket. ${verdict(got, N)}`); };
  show();
}

// ---------- Station 2: cause and consequence ----------
function startKedja() {
  open('kedja'); const N = 5; let i = 0; let got = 0; let chain = null; let slots = []; let locked = false;
  const tasks = shuffle(CHAINS).slice(0, N);
  const slotEls = () => [...$('kedja-slots').querySelectorAll('.slot')];
  const render = () => {
    const ol = $('kedja-slots'); ol.innerHTML = '';
    slots.forEach((t, k) => {
      const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button'; b.className = 'slot' + (t ? ' filled' : ''); b.dataset.k = k;
      b.innerHTML = t ? `<span class="n">${k + 1}</span>${esc(t)}` : `<span class="n">${k + 1}</span><span class="fine">${k === 0 ? 'Orsaken' : k === slots.length - 1 ? 'Följden' : 'Sedan'}</span>`;
      b.setAttribute('aria-label', t ? `Plats ${k + 1}: ${t}. Tryck för att ta bort.` : `Plats ${k + 1}, tom`);
      b.onclick = () => { if (locked || !t) return; slots[k] = null; render(); };
      li.append(b); ol.append(li);
    });
    const pool = $('kedja-pool'); pool.innerHTML = '';
    for (const t of shuffledLinks) {
      if (slots.includes(t)) continue;
      const c = document.createElement('button'); c.type = 'button'; c.className = 'card'; c.textContent = t;
      c.setAttribute('aria-label', `${t}. Tryck för att lägga i nästa tomma plats.`);
      draggable(c, slotEls, (slot) => { const k = +slot.dataset.k; slots[k] = t; render(); },
        () => { const k = slots.indexOf(null); if (k >= 0) { slots[k] = t; render(); } });
      pool.append(c);
    }
    $('kedja-check').disabled = slots.includes(null);
  };
  let shuffledLinks = [];
  const show = () => {
    chain = tasks[i]; locked = false; const links = chain[0];
    shuffledLinks = shuffle(links); if (shuffledLinks.every((t, k) => t === links[k])) shuffledLinks.reverse();
    slots = links.map(() => null);
    $('kedja-count').textContent = `${i + 1}/${N}`; $('kedja-fb').textContent = ''; $('kedja-fb').className = 'feedback';
    $('kedja-q').textContent = 'Bygg kedjan: vad ledde till vad? Dra länkarna till platserna, eller tryck på dem i tur och ordning.';
    $('kedja-check').hidden = false; $('kedja-next').hidden = true; $('kedja-pool').hidden = false;
    render();
  };
  $('kedja-check').onclick = () => {
    const links = chain[0]; const ok = slots.every((t, k) => t === links[k]); locked = true;
    if (ok) got++; else sk('hint');
    slotEls().forEach((b, k) => { const good = slots[k] === links[k]; b.classList.add(good ? 'ok' : 'bad'); b.insertAdjacentHTML('afterbegin', `<span class="n" aria-hidden="true">${good ? '✓' : '✗'}</span>`); });
    const right = links.map((t, k) => `${k + 1}. ${esc(t)}`).join('<br>');
    feedback($('kedja-fb'), ok, ok ? `✓ Kedjan håller! <span class="why">${esc(chain[1])}</span>` : `✗ Inte riktigt. Så här hänger det ihop:<span class="why">${right}</span><span class="why">${esc(chain[1])}</span>`);
    $('kedja-check').hidden = true; $('kedja-pool').hidden = true; $('kedja-next').hidden = false; $('kedja-next').textContent = i < N - 1 ? 'Nästa' : 'Se resultatet'; $('kedja-next').focus();
  };
  $('kedja-next').onclick = () => { i++; if (i < N) show(); else end('kedja', got, N, `kedjor rätt på första försöket. ${verdict(got, N)}`); };
  show();
}

// ---------- Station 3: the source ----------
function startKalla() {
  open('kalla'); const N = 6; let i = 0; let got = 0;
  // six tasks, as many different sources as possible
  const tasks = []; const used = new Set();
  for (const t of shuffle(SOURCE_TASKS)) if (tasks.length < N && !used.has(t.s || t.q)) { tasks.push(t); used.add(t.s || t.q); }
  const parts = (text) => text.split(/(\[\[.*?\]\])/).filter(Boolean);
  const show = () => {
    const t = tasks[i]; const s = SOURCES[t.s];
    $('kalla-count').textContent = `${i + 1}/${N}`; $('kalla-fb').textContent = ''; $('kalla-fb').className = 'feedback'; $('kalla-next').hidden = true;
    $('kalla-src').hidden = !s; $('kalla-q').textContent = t.q; $('kalla-choices').innerHTML = '';
    if (s) {
      $('kalla-cap').innerHTML = `<b>${esc(s.cap)}</b>${s.real ? '<span class="tag real">översatt</span>' : '<span class="tag">övningskälla</span>'}`;
      $('kalla-note').textContent = s.real ? 'En verklig text, här i svensk översättning.' : 'Skriven för appen efter förebild av tidens dokument – inte ett verkligt dokument.';
      const bq = $('kalla-text'); bq.innerHTML = ''; bq.dataset.done = ''; bq.classList.toggle('tap', !!t.ans);
      let k = 0;
      for (const p of parts(s.text)) {
        if (p.startsWith('[[')) {
          const txt = p.slice(2, -2);
          if (t.ans) {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'phrase'; b.textContent = txt; const idx = k;
            b.onclick = () => answerTap(t, idx, b); bq.append(b);
          } else bq.append(txt);
          k++;
        } else bq.append(p);
      }
    }
    if (!t.ans) pick($('kalla-choices'), t.a, (ok) => done(t, ok));
  };
  const answerTap = (t, idx, b) => {
    const bq = $('kalla-text'); if (bq.dataset.done === '1') return; bq.dataset.done = '1';
    const ok = t.ans.includes(idx); const phrases = [...bq.querySelectorAll('.phrase')];
    phrases.forEach((p, k) => { if (k === t.ans[0] || (ok && p === b)) { p.classList.add('right'); p.prepend('✓ '); } });
    if (!ok) { b.classList.add('wrong'); b.prepend('✗ '); sk('hint'); }
    phrases.forEach((p) => { p.disabled = true; });
    done(t, ok);
  };
  const done = (t, ok) => {
    if (ok) got++;
    feedback($('kalla-fb'), ok, `${ok ? '✓ Rätt!' : '✗ Inte riktigt.'} <span class="why">${esc(t.why)}</span>`);
    $('kalla-next').hidden = false; $('kalla-next').textContent = i < N - 1 ? 'Nästa' : 'Se resultatet';
  };
  $('kalla-next').onclick = () => { i++; if (i < N) show(); else end('kalla', got, N, `rätt tolkat. ${verdict(got, N)}`); };
  show();
}

// ---------- Stations 4 and 5: sort a card into a bin ----------
function sorter(sid, bank, N, name, endText) {
  open(sid); let i = 0; let got = 0; let answered = false;
  const cards = shuffle(bank).slice(0, N);
  const bins = () => [...$(sid + '-sorter').querySelectorAll('.bin')];
  const answer = (bin) => {
    if (answered) return; answered = true;
    const [, key, why] = cards[i]; const ok = bin === key; if (ok) got++; else sk('hint');
    bins().forEach((b) => { b.disabled = true; const m = b.dataset.bin === key ? 'right' : b.dataset.bin === bin ? 'wrong' : ''; if (m) { b.classList.add(m); b.querySelector('b').insertAdjacentHTML('afterbegin', `<span class="mark">${m === 'right' ? '✓' : '✗'} </span>`); } });
    const card = $(sid + '-deck').firstElementChild; if (card) { card.disabled = true; card.textContent = (ok ? '✓ ' : '✗ ') + card.textContent; }
    feedback($(sid + '-fb'), ok, `${ok ? '✓ Rätt' : '✗ Nej'} – ${esc(name(key))}. <span class="why">${esc(why)}</span>`);
    $(sid + '-next').hidden = false; $(sid + '-next').textContent = i < N - 1 ? 'Nästa kort' : 'Se resultatet';
  };
  bins().forEach((b) => { b.onclick = () => answer(b.dataset.bin); });
  const show = () => {
    answered = false; $(sid + '-count').textContent = `${i + 1}/${N}`; $(sid + '-fb').textContent = ''; $(sid + '-fb').className = 'feedback'; $(sid + '-next').hidden = true;
    bins().forEach((b) => { b.disabled = false; b.classList.remove('right', 'wrong'); b.querySelectorAll('.mark').forEach((m) => m.remove()); });
    const deck = $(sid + '-deck'); deck.innerHTML = '';
    const c = document.createElement('button'); c.type = 'button'; c.className = 'card'; c.textContent = cards[i][0];
    c.setAttribute('aria-label', `${cards[i][0]}. Dra kortet till ett av svaren, eller tryck på ett svar.`);
    draggable(c, bins, (b) => answer(b.dataset.bin), null);
    deck.append(c);
  };
  $(sid + '-next').onclick = () => { i++; if (i < N) show(); else end(sid, got, N, endText(got)); };
  show();
}
function startEmig() {
  sorter('emig', EMIG, 6, (k) => (k === 'push' ? 'det drev människor bort från Sverige' : 'det lockade människor till Amerika'),
    (got) => `rätt. Forskare kallar det push och pull: det som stöter bort och det som drar till sig. ${verdict(got, 6)}`);
}
function startDanu() {
  sorter('danu', ERAS, 6, (k) => `det hör till Sverige ${ERA_NAME[k]}`,
    (got) => `rätt. Vad har förändrats mest – och vad är sig likt? ${verdict(got, 6)}`);
}

// ---------- The final quiz ----------
function startQuiz() {
  open('quiz'); const N = 8; let i = 0; let got = 0;
  const qs = shuffle(BANK).slice(0, N);
  const show = () => {
    const [q, ...rest] = qs[i]; const why = rest.pop();
    $('quiz-count').textContent = `${i + 1}/${N}`; $('q-text').textContent = q; $('q-fb').textContent = ''; $('q-fb').className = 'feedback'; $('q-next').hidden = true;
    pick($('q-choices'), rest, (ok) => {
      if (ok) got++;
      feedback($('q-fb'), ok, `${ok ? '✓ Rätt!' : `✗ Rätt svar: ${esc(rest[0])}.`} <span class="why">${esc(why)}</span>`);
      $('q-next').hidden = false; $('q-next').textContent = i < N - 1 ? 'Nästa fråga' : 'Se resultatet';
    });
  };
  $('q-next').onclick = () => { i++; if (i < N) show(); else end('quiz', got, N, got === N ? 'rätt – full pott!' : `rätt. ${verdict(got, N)}`); };
  show();
}
