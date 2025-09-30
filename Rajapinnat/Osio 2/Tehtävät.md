Lue Materiaalit osio ja tee seuraavia tehtäviä. Teknologian jolla teet tehtävät, voit itse päättää. Suositus on React

# Tehtävä 1: Ohjelmointivitsit (Programming Quotes API) **Tätä jatketaan osassa 4!**

Tutustu [Programming Quotes API](https://programming-quotesapi.vercel.app/docs):n dokumentaatioon.

Toteuta nettisivu, jossa nappia painamalla luodaan satunnainen ohjelmointi vitsi.


# Tehtävä 2: Hauskat faktat (Meow Facts API)

Tutustu[ Meow Facts API](https://github.com/wh-iterabb-it/meowfacts):n dokumentaatioon.

Toteuta nettisivu, jossa nappia painamalla käyttäjä saa satunnaisen faktan kissoista. 


# Tehtävä 3: Koira-galleria (Dog CEO API)

Tututstu [Dog CEO API](https://dog.ceo/dog-api/documentation/):n dokumentaatioon.

Toteuta nettisivu jossa on nappi, jolla käyttäjälle näytetään satunnainen kuvan koirasta. Nettisivulla on myös drop-down valikko, josta käyttäjä voi valita koiran rodun, jonka kuva näytetään käyttäjälle.

 
# Tehtävä 4: Pokemon tietopankki (PokeAPI)

Tutustu [PokeAPI](https://pokeapi.co/):n dokumentaatioon.

4.1 Toteuta nettisivu jossa on hakukenttä, jolla käyttäjä voi hakea tietoja pokemonista joko pokemonin nimellä tai pokedex numerolla. 
Tulosta sivulle seuraavat tiedot:
Pokémonin nimi, pokedex indeksi, tyypit, paino, korkeus, statsit sekä kuva normaalista että shiny-muodosta.

4.2 Lisää napit nettisivulle, joissa lukee pokedexissä seuraavana ja edellisenä olevan pokemonin nimi sekä nappia painamalla tulosta näytölle kyseisen pokemonin tiedot.

4.3 Värikoodaa pokemonin tyypin teksti vastaamaan tyyppiä. Esimerkiksi tyypin ollessa tuli, väri on punainen tai tyypin ollessa vesi, väri on sininen.

4.4 Lisää sivulle mahdollisuus kuunnella haetun pokemonin huuto

4.5 Tulosta sivulle myös pokemonin abilityt. Abilityä painamalla tulostetaan näytölle abilityn tiedot: Nimi, efekti ja pokemonit, joilla voi olla kyseinen ability

 
# Tehtävä 5: Tietovisa (Open trivia API)

Tutustu [Open trivia API](https://opentdb.com/api_config.php):n dokumentaatioon

5.1 Toteuta nettisivu, jossa on valikko mistä käyttäjä voi valita kysymysten määrän, kategorian, kysymysten tyypin sekä vaikeutason. Valittuaan tietovisan tiedot painetaan aloita nappia, jolloin tietovisa lähtee käyntiin ja näytetään ensimmäinen kysymys näytöllä. Vastausvaihtoehdot ovat nappeina ja joita painalla voidaan vastata kysymykseen. Nappia painamalla näytetään käyttäjälle oliko vastaus oikein, ennen kuin siirrytään uuteen kysymykseen. Viimeisen kysymyksen jälkeen palataan valikko näkymään.

5.2 Toteuta nettisivulle laskuri, joka laskee käyttäjän oikeat vastaukset

5.3 Toteuta nettisivulle timeri, jonka aikana käyttäjän täytyy vastata kysymykseen. Jos timerista loppuu aika, siirrytään seuraavaan kysymykseen.

 
# Tehtävä 6: Animehaku (Jikan API)

Tutustu [Jikan API](https://jikan.moe/):n dokumentaatioon. 

Toteuta seuraavanlainen nettisivu:
6.1 Nettisivulla on hakupalkki, jolla käyttäjä voi hakea animesarjoja. Haun tehtyään sivulle tulostetaan ensimmäiset 6 tulosta haulle. Tuloksista näytetään animen nimi englanniksi ja japaniksi sekä kuva

6.2 Lisää haulle lisävaihtoehtoja. Tee dropdown valikot seuraaville vaihtoehdoille:
 - Animen tyyppi (tv, movie, ova, special, ona, music, cm, pv, tv_special),
 - Animen status (airing, complete, upcoming),
 - Ikäraja (g, pg, pg13, r17, r, rx),
 - sekä tekstikentät min- ja max pisteille. Tekstikentät ottavat vastaan numeron 0-10 välillä.

Jos mitään ei laiteta johonkin lisäkenttään, kyseistä tietoa ei käytetä haussa.

6.3 Lisää sivulle ominaisuus, jossa tuloksen kuvasta klikattaessa avautuu uusi sivu, jossa on tietoja kyseisestä animesta. Sivulle tulostetaan seuraavat tiedot:
 - Animen nimi englanniksi sekä japaniksi,
 - Kuva animesta
 - Animen synopsis
 - Animen tyyppi
 - Jaksojen määrä
 - Animen status
 - Tieto mistä mihin anime julkaistiin telkkarissa
 - Ikäraja
 - Score

6.4 Lisää animen esittelysivulle 4 animea joita voisi ehdottaa kyseisestä animesta pitäville henkilöille. Näytä ehdotusten nimi englanniksi sekä japaniksi ja kuva. Jälleen kuvaa klikkaamalla avautuu kyseisen animen esittelysivu.

6.5 Lisää etusivulle hakupalkin alapuolelle listaus tällä hetkellä julkaisussa olevista animeista. Näytä 8 animea. Näytä animen nimi englanniksi ja japaniksi sekä animen kuva.

6.6 Lisää etusivulle nappi, jolla generoidaan satunnainen anime. Näytä kyseisen animen esittelysivu.

6.7 Make it pretty


# Tehtävä 7: Sääennuste (OpenWeather API)

Tässä tehtävässä tarvitaan API avain, jonka avulla voidaan Openweather API:ta hyödyntää.

Tutustu [OpenWeather API](https://openweathermap.org/city/2643743):n dokumentaatioon, luo käyttäjä sivulle ja hanki API-avain itsellesi. Tässä tehtävässä hyödynnetään ilmaisen käyttäjän ominaisuuksia.

Toteuta seuraavanlainen nettisivu:

7.1. Käyttäjä pystyy hakemaan paikan nimellä säätietoja kyseisestä paikasta. Käyttäjälle näytetään tämän hetkinen sää, 5 päivän ennuste sekä ilmansaasteet.

7.2. Tee 5 päivän ennusteesta kaavio, josta käyttäjä näkee kätevästi lämpötilan ja sateenmäärän. Voit hyödyntää ulkopuolisia kirjastoja kuten Chart.js.

7.3. Lisää sivulle virheenkäsittely, jolla huomautat käyttäjää, jos kaupungin nimi on kirjoitettu väärin tai kyseistä kaupunkia ei ole olemassa.

7.4. Toteuta nettisivulle dynaaminen taustakuva, mikä vaihtuu vastaamaan haetun paikan tämän hetken säätä. Jos on aurinkoista, niin vaihda taustakuvaksi aurinkoinen kuva, ukkosella ukkosen kuva, jne. Hyödynnä tähän Pexels API:ta. HUOM: Pexels vaatii kanssa API-avaimen.

7.5. Lisää ominaisuus, jossa nettisivun auetessa haetaan käyttäjän sijainnin sääennuste, jos käyttäjä antaa luvan käyttää tietokoneen sijaintia.

7.6. Lisää nettisivulle sääkartta, jossa näkyy sademäärä haetun alueen ympärillä. Kartan piirtämiseen voit hyödyntää Leaflet kirjastoa sekä OpenStreetMap API:ta.

 
# Tehtävä 8: Pelien tarjousten seuranta (CheapSharkAPI)

Tutustu [CheapShark API](https://apidocs.cheapshark.com/):n dokumentaatioon.

Toteuta seuraavanlainen nettisivu:
7.1 Nettisivulla on hakupalkki, jolla käyttäjä voi hakea pelien tarjouksia. Tulosta hakukentän haulla saadut pelivaihtoehdot näytölle. Näytä pelin nimi sekä kuva pelistä. 

7.2 Painamalla pelin kuvasta aukeaa näkymä, jossa näkyy pelin nimi, kuva, alin hinta koskaan sekä tämän hetkiset tarjoukset. Näytä tämän hetkisistä tarjouksissa pelin nimi, tarjouksen tarjoavan kaupan nimi ja logo, tarjouksen hinta, pelin alkuperäinen hinta.

 
# Tehtävä 9: Bitcoin

Seuraava tehtävä on ollut työnhaun ohjelmointitehtävänä:

Scrooge McDuck is once again requesting consultation from fellow ducks. This time Scrooge has his eyes on cryptocurrency — bitcoin to be exact — and he needs a tool to analyze its market value for a given date range. Your mission, should you choose to accept it, is to create an application that meets Scrooge’s needs. You are free to use any technology of your choosing. The resulting application can be for example a web page, an API backend, a mobile application, or anything else you deem suitable.

## Application

Scrooge wants to use the application to get the following information for different date ranges he is analyzing:

Additional information:

- Both start and end dates should be included in a date range.
- A day’s price means the price at 00:00 UTC time (use price data from as close to midnight as possible as the day’s price, if you don’t have a datapoint from exactly midnight).
- Allow the user of your application to pass the start and end dates of the date range in some way, e.g. via input fields in a UI or as parameters to an API.

#### A. How many days is the longest bearish (downward) trend within a given date range?

- Definition of a downward trend shall be: “Price of day N is lower than price of day N-1”
- Expected output: The maximum amount of days bitcoin’s price was decreasing in a row.
Example: In bitcoin’s historical data from CoinGecko, the price decreased 2 days in a row for the inputs from 2020-01-19 and to 2020-01-21, and the price decreased for 8 days in a row for the inputs from 2020-03-01 and to 2021-08-01.

#### B. Which date within a given date range had the highest trading volume?

- Expected output: The date with the highest trading volume and the volume on that day in euros.

#### C. Scrooge has access to Gyro Gearloose’s newest invention, a time machine. Scrooge wants to use the time machine to profit from bitcoin. The application should be able to tell for a given date range, the best day for buying bitcoin, and the best day for selling the bought bitcoin to maximize profits. If the price only decreases in the date range, your output should indicate that one should not buy (nor sell) bitcoin on any of the days. You don't have to consider any side effects of time travel or how Scrooge's massive purchases would affect the price history.

- Expected output: A pair of days: The day to buy and the day to sell. In the case when one should neither buy nor sell, return an indicative output of your choice.

## Use CoinGecko’s public API to get the needed data

Use (https://www.coingecko.com/en/api/documentation) to get the needed data. You will only need to use the `/coins/{id}/market_chart/range` endpoint. Read its documentation to understand how it works. Note that the API returns data with different granularity depending on the date range's length.

Tip: You should add 1 hour to the `to` input to make sure that you always get data for the end date as well. Scrooge’s Money Bin only holds euros, so that is the only fiat currency you need to consider.

For example, the following URL can be used to fetch bitcoin’s price, market cap, and volume information in euros (€) from January 1, 2020, to December 31, 2020:

```
https://api.coingecko.com/api/v3/coins/bitcoin/market_chart/range?vs_currency=eur&from=1577836800&to=1609376400
