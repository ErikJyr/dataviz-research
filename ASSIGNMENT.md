# Avalike andmete uurimine

TAK25 · Kuressaare Ametikool

[Eelmises projektis](https://github.com/kuressaareametikool/dataviz-sheets) tõite klassi kogutud andmed Google Sheetsist JavaScripti ja esitasite tulemusi Chart.js-i abil. Nüüd valige ise avalik andmestik (*dataset*) ning uurige, millisele küsimusele selle andmed vastata aitavad. Töötage 2–3-liikmelises tiimis. Hoidke uurimiskava, töö käik ja tulemused oma tiimi [README-s](README.md).

## 1. etapp · uurimiskava enne jõuluvaheaega

Teil on 90 minutit. Tunni lõpuks esitage tiimi repositooriumis uurimiskava ja tutvustage seda klassile. Selles tunnis piisab veebibrauserist või tabelarvutusprogrammist. Programmeerimine, andmebaasi loomine ja jooniste tegemine jäävad järgmisse õppeplokki.

| Aeg | Tegevus | Tulemus |
| --- | --- | --- |
| 0–10 min | Moodustage tiim, tehke ühine koopia ja valige teema. | Oma README ja esialgne uurimisidee. |
| 10–30 min | Avage vähemalt kahe avaliku allika andmed ja vaadake näidisridu. | README võrdlustabelis on kaks täidetud rida. |
| 30–50 min | Valige andmestik, kirjeldage tunnuseid ja täpsustage küsimusi. | Küsimused on seotud konkreetsete veergudega. |
| 50–65 min | Valige analüüsivõtted ja joonised, lõpetage kava. | README jaotised 1–11 ja 16–18 on täidetud. |
| 65–90 min | Tutvustage kava klassile, iga tiim 2–3 minutit. | Kandke saadud tagasiside töökäigu logisse. |

1. **Looge üks tiimi repositoorium.** Üks liige teeb kooli repositooriumist koopia GitHubi nupuga `Fork` ja annab teistele tiimiliikmetele kirjutusõiguse. Muutke README-d oma koopias. Salvestage muudatused ingliskeelse commit'i sõnumiga, näiteks `Add research proposal`.
2. **Võrrelge allikaid.** Alustage [andmeallikate juhendist](DATA-SOURCES.md) või otsige oma teemaga seotud avalikke andmeid. Avage kummastki allikast fail, andmetabel või API vastus. Vaadake veerupäiseid ja mõnda andmerida. Märkige võrdlustabelisse vorming, ligipääsu viis ja ligikaudne maht ridades või baitides. Kui mõne allika andmeid ei õnnestu avada, pange takistus kirja ja otsige järgmine allikas.
3. **Kontrollige valitud andmestikku.** Selgitage ühe vaadeldud kirje abil, mida üks rida tähistab. Nimetage küsimuste jaoks olulised tunnused, nende tüübid ja ühikud. Eristage kogu andmestiku mahtu teie valitud väljavõtte mahust. Kirjeldage vähemalt üht piirangut ja selle mõju võrdlusele.
4. **Sõnastage üks põhiküsimus ja vähemalt üks lisaküsimus.** Näiteks „Kuidas muutus Saare maakonna elanike arv valitud aastatel?” Lisaküsimus võiks olla „Millisel aastal oli muutus eelmise aastaga võrreldes kõige suurem?” Kontrollige, kas andmed sisaldavad vastamiseks vajalikku ajavahemikku ja tunnuseid.
5. **Kavandage analüüs ja joonised.** Selgitage iga küsimuse puhul, milliseid ridu vajate ning mida nendega teete. Näiteks kahe järjestikuse aasta elanike arvu vahe näitab muutust inimestes. Põhjendage, kuidas valitud joonis võrdlust toetab. Märkige README-sse tööjaotus, esimene logikanne ja kasutatud allikad.
6. **Esitlege kava 2–3 minutiga.** Näidake oma README-d. Öelge uurimisküsimus, näidake andmenäidet ning põhjendage allika valikut. Lõpetage kavandatud võrdluse, joonise ja ühe olulise piiranguga.

## 2. etapp · teostus järgmises õppeplokis

1. **Hankige korratav väljavõte.** Salvestage algandmed ja dokumenteerige valitud periood, tunnused, allika aadress ning hankimise kuupäev. Järgige [andmefailide juhendit](data/README.md).
2. **Valmistage andmed ette.** Kontrollige kuupäevi, ühikuid, korduvaid ridu ja puuduvaid väärtusi. Näiteks tühi temperatuurilahter ja mõõdetud 0 °C tähendavad eri asju. Säilitage algandmed ja kirjeldage iga muudatust README jaotises 12.
3. **Tutvuge andmebaasiga** (*database*). Andmebaasis saate hoida andmeid tabelina ja valida päringuga (*query*) vajalikud read. Proovige koos õpetajaga, kuidas importida väljavõte tabelisse ja leida ühe piirkonna või perioodi kirjed. Võrrelge valitud kirjete arvu algfailiga.
4. **Tehke kavandatud võrdlused.** Rühmitage andmed näiteks aasta või piirkonna järgi ning arvutage küsimusele sobiv näitaja. Kontrollige väikese väljavõtte tulemust käsitsi. Kirjutage lahenduse failid kataloogi `src/` ja kirjeldage töö kordamist README jaotises 13.
5. **Visualiseerige ja tõlgendage.** Kasutage sobivat joonist, näiteks joondiagrammi muutuse või tulpdiagrammi rühmade näitamiseks. Lisage pealkiri, telgede nimetused, ühikud ja andmeallikas. Võite kasutada varasemast tuttavat Chart.js-i.
6. **Lõpetage projekt.** Esitage README jaotistes 14–15 iga küsimuse vastus koos arvulise tulemuse, joonise ja piiranguga. Täiendage tööjaotust, logi ja allikaid. Laske teisel tiimiliikmel dokumenteeritud sammude järgi üks tulemus uuesti leida.

Valmis töö esitage oma tiimi repositooriumi lingina. Sellelt peab lugeja leidma nii uurimiskava, korratavad töövõtted kui ka andmetega põhjendatud vastused.
