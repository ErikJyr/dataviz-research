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

Lisage iga vaadatud allika nimi ja URL [README andmeallikate loendisse](README.md#6-kaalutud-andmeallikad). Kui avasite konkreetse andmestiku, kasutage selle otselinki.
