# Kust leida uurimiseks andmeid?

Avage mõni allikas ja vaadake, millised teemad teile huvi pakuvad. Alustuseks piisab väikesest väljavõttest, kus näete tegelikke väärtusi ja nende tähendust.

## Portaalid andmestike otsimiseks

| Andmeallikas | Mida sealt leida? |
| --- | --- |
| [Eesti andmete teabevärav](https://andmed.eesti.ee/datasets?type=ALL) | Eesti avaliku sektori andmestikud, sealhulgas registrid ja andmeteenused. |
| [Statistikaamet](https://andmed.stat.ee/et/stat) | Eesti rahvastiku, majanduse, palkade ja hariduse statistika ning piirkondlikud võrdlused. |
| [Keskkonnaportaal](https://keskkonnaportaal.ee/et/avaandmed/avaandmete-allalaadija) | Ilma- ja keskkonnaandmed, mida saab alla laadida muu hulgas CSV-vormingus. |
| [Eurostat](https://ec.europa.eu/eurostat/data/database) | Euroopa riikide võrreldavad näitajad ja pikad aegread. Andmeid saab küsida ka rakendusliidese (API) kaudu. |
| [Our World in Data](https://ourworldindata.org/) | Ülemaailmsed arengunäitajad koos graafikute ja CSV-vormingus allalaaditavate andmetega. |
| [World Bank Open Data](https://data.worldbank.org/) | Riikide majandus- ja arengunäitajad, mida saab alla laadida või API kaudu küsida. |

## Näidisandmestikud

| Allikas | Kuidas avada andmenäide? | Mida saate uurida? |
| --- | --- | --- |
| [Statistikaamet · rahvastikutabel RV022U](https://andmed.stat.ee/et/stat/rahvastik__rahvastikunaitajad-ja-koosseis__rahvaarv-ja-rahvastiku-koosseis/RV022U) | Valige paar aastat ja Saare maakond ning kuvage tabel. Võrrelge valikuid „Vanuserühmad kokku” ja „0–4”. Tulemuse saate salvestada CSV-vormingus. | Maakonna elanike arv 1. jaanuaril. Vanuserühmade võrdlemisel jätke koguarv eraldi, et samu inimesi ei loendataks kaks korda. |
| [Keskkonnaagentuur · ajaloolised ilmaandmed](https://www.ilmateenistus.ee/kliima/ajaloolised-ilmaandmed/) | Valige üks ilmajaam, õhutemperatuur ja lühike ajavahemik. Laadige väljavõte alla ning vaadake aega, ühikut ja mõõtmiste sagedust. | Temperatuuri muutumine ühes jaamas. Kahe jaama võrdlemiseks kontrollige, et periood ja mõõtmiste sagedus kattuksid. |
| [Maailmapank · Eesti rahvaarv aastate kaupa](https://api.worldbank.org/v2/country/EST/indicator/SP.POP.TOTL?format=json) | Avage link brauseris. Vastuse alguses on lehekülgede info. Sellele järgnevatest kirjetest otsige välju `date` ja `value`. | Riigi rahvaarvu muutus aastate lõikes. Maakonna tasandil võrdlemiseks vajate teist allikat. |

## Mida märkida võrdlustabelisse?

Andmestikega tutvudes lisage [README võrdlustabelisse](README.md#6-kaalutud-andmeallikad) lingid ja paar tähelepanekut andmete sisu kohta. Kui hakkate hiljem andmestikku valima, täiendage võrdlust järgmiste andmetega.

- **Sisu ja vorming.** Sõnastage, mida üks kirje tähistab. Märkige avatud faili või vastuse vorming, näiteks CSV, XLSX või JSON.
- **Suurus.** Kasutage faili mahtu, andmeridade arvu või teenuse antud kirjete koguarvu. Kirjutage hinnangu juurde ühik ja tehtud valikud. API vastuses võib olla korraga ainult üks lehekülg.
- **Ligipääsetavus.** Salvestage konkreetse tabeli, faili või päringu link. Kui link avab valikuvormi, pange kirja ka tehtud valikud. Märkige, kas andmed avanesid vabalt või vajasite kontot või API-võtit.
- **Sobivus.** Nimetage tunnus, millega saate küsimusele vastata, ning kontrollige ajavahemikku, piirkonda ja ühikuid. Lugege avaldaja selgitusi puuduvate väärtuste kohta.
- **Kasutustingimused.** Otsige litsentsi või kasutustingimuste linki. Kontrollige, kuidas tuleb allikale viidata ja kas võite andmefaili oma repositooriumis jagada.
