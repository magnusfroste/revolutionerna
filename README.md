# Revolutionernas tid

Historia för åk 7–9: perioden cirka 1700–1900 – upplysningen, den amerikanska och den franska
revolutionen, industrialiseringen i Storbritannien och Sverige, emigrationen till Amerika och
folkrörelsernas framväxt. Ren HTML, CSS och JavaScript utan byggsteg, byggd på Skolappars
startmall med stationer (`core.js` är mallens motor, innehållet ligger i `app.js`).

## Stationerna
1. **Tidslinjen** – dra fyra eller fem händelser i rätt ordning (eller flytta med pilarna). Årtal och
   sammanhang visas efteråt. Närmare årtal ju längre omgången går.
2. **Orsak och följd** – bygg en kedja från orsak till konsekvens, till exempel från Watts ångmaskin
   till flytten från landet till staden.
3. **Källan** – läs en källa och tryck på rätt del av texten, eller välj en tolkning. Äkthet,
   tidssamband, beroende, tendens, kvarleva och relevans.
4. **Till Amerika** – sortera skäl att utvandra: bort från Sverige (push) eller till Amerika (pull).
5. **Då och nu** – hör det till Sverige omkring 1800, omkring 1900 eller i dag?
6. **Slutprovet** – åtta frågor från hela perioden, med förklaring efter varje svar.

Varje omgång har ett slut och ett resultat, och uppgifterna dras ur en bank som är minst tre gånger
så stor som omgången. Efter ett fel svar visas varför.

## Lgr22 (centralt innehåll, historia 7–9)
- **HI.7-9.1.3** Industrialiseringen i Europa och Sverige. Olika orsaker till industrialiseringen och
  konsekvenser av denna för människor och miljö.
- **HI.7-9.1.4** Revolutioner och framväxten av nya idéer, samhällsklasser och politiska ideologier.
- **HI.7-9.1.5** Tolkning av historiska källor från någon tidsperiod och granskning utifrån
  källkritiska kriterier. Värdering av källornas relevans utifrån historiska frågor.
- **HI.7-9.3.3** Kontinuitet och förändring med utgångspunkt i långa historiska linjer kring
  levnadsvillkor, migration och makt.

Samma id:n står i `curriculum.json` och i appens vy "Till läraren".

## Källorna
Källor märkta "översatt" är verkliga texter i egen svensk översättning (självständighetsförklaringen
1776, deklarationen 1789, Olympe de Gouges 1791, Kant 1784, Adam Smith 1776, Kommunistiska
manifestet 1848). Källor märkta "övningskälla" är skrivna för appen efter förebild av tidens brev,
annonser, regler och kyrkböcker, och appen säger det vid källan.

## Integritet
Ingen inloggning, ingen reklam, ingen talsyntes. Stjärnor och ljudval sparas bara på enheten.
Skolappars kodsnutt (`kotten.js`) räknar anonymt `round_start`, `level`, `hint`, `round_done` och
`sound_off`.
