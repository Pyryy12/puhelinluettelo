**API (Application Programming Interface, suomeksi "sovellusohjelmointirajapinta")** on rajapinta, jonka avulla kaksi eri ohjelmistoa tai järjestelmää voivat kommunikoida keskenään. Se määrittelee tavat ja säännöt, joilla toinen sovellus voi pyytää palveluita, tietoja tai toimintoja toiselta sovellukselta tai palvelulta.

 
## Miten API toimii?

API toimii välittäjänä käyttäjän ja taustalla olevan järjestelmän välillä:

    Pyynnön lähettäminen: Käyttäjä (tai ohjelma) lähettää pyynnön API:n kautta.
    API:n toiminta: API välittää pyynnön taustajärjestelmään, kuten tietokantaan tai verkkopalvelimeen.
    Vastaus: API palauttaa tulokset käyttäjälle, kuten tiedot tai onnistumisviestin.

 
Esimerkki arkielämästä: Ravintola ja tarjoilija

Kuvitellaan, että olet ravintolassa:

    Sinä olet asiakas, joka haluaa ruokaa.
    Keittiö on palvelu, joka valmistaa ruuan.
    Tarjoilija toimii API:na, joka:
        Ottaa tilauksesi vastaan (lähettää pyynnön).
        Välittää sen keittiöön (käsittelee tiedon).
        Palauttaa sinulle ruuan (vastauksen).

 
## Mihin API:ta käytetään?

API:ta käytetään, kun ohjelmistot tarvitsevat:

    Tietojen hakemista ulkoisista palveluista.
        Esimerkki: Sääsovellus hakee säätietoja OpenWeather API:sta.
    Palveluiden suorittamista.
        Esimerkki: Verkkokauppa käyttää maksupalvelu API:ta käsittelemään korttimaksuja.
    Integraatiota eri sovellusten välillä.
        Esimerkki: Sovellus, joka yhdistää Google Maps -kartat ja reittiohjeet omaan palveluunsa.

 
## HTTP-Protokolla

### HTTP-protokolla (HyperText Transfer Protocol) on säännöstö, jonka avulla tietokoneet voivat vaihtaa tietoja verkossa. Web-sivut, API:t ja palvelimet käyttävät tätä protokollaa tietojen hakemiseen ja näyttämiseen.

    HTTP-pyyntö (HTTP Request): Kun verkkosivu haluaa hakea tietoa API:lta, se lähettää palvelimelle HTTP-pyynnön.
    HTTP-vastaus (HTTP Response): Kun palvelin vastaanottaa pyynnön, se vastaa lähettämällä pyydetyt tiedot tai virheilmoituksen, jos pyyntö epäonnistui.

### HTTP-pyyntöjen päätyypit

Yleisimmät HTTP-pyynnöt, joita käytetään API:n kanssa, ovat:

    GET: Käytetään tiedon hakemiseen palvelimelta (esimerkiksi hakemaan tietoja käyttäjistä tai sääennusteista).
    POST: Käytetään uuden tiedon lähettämiseen palvelimelle (esimerkiksi uuden käyttäjän rekisteröimiseen tai lomaketietojen lähettämiseen).
    PUT: Käytetään olemassa olevan tiedon päivittämiseen palvelimella (esimerkiksi käyttäjän tietojen muuttamiseen).
    DELETE: Käytetään tiedon poistamiseen palvelimelta (esimerkiksi poistamaan käyttäjän tiedot).

### Statuskoodit

Kun palvelin vastaa pyyntöön, se palauttaa statuskoodin, joka kertoo, miten pyyntö onnistui. Tärkeimpiä koodiluokkia ovat:

    200-sarja (onnistuneet pyynnöt): 200 OK tarkoittaa, että pyyntö onnistui ja data palautetaan.
    300-sarja (uudelleenohjaukset): 301 tarkoittaa pysyvää uudelleenohjausta.
    400-sarja (asiakasvirheet): 404 Not Found tarkoittaa, että pyydettyä resurssia ei löytynyt.
    500-sarja (palvelinvirheet): 500 Internal Server Error tarkoittaa, että palvelin ei kyennyt käsittelemään pyyntöä.

## API-pyynnön rakenne

HTTP-pyynnön rakenne sisältää seuraavat osat:

    URL (Uniform Resource Locator): Pyynnön osoite, joka sisältää tiedon siitä, mihin API-pyyntö lähetetään. Esimerkki: https://api.example.com/data?city=helsinki
    Parametrit: Pyynnön mukana lähetettävät lisätiedot. Parametrit lisätään URL:iin kysymysmerkin (?) jälkeen, esim. city=helsinki. Monia parametreja voi lisätä ja ne erotetaan &-merkillä, esim. &units=metric.
    Headerit: Pyynnön mukana kulkevat otsikkotiedot, jotka voivat sisältää tietoja, kuten API-avaimen (avain, joka mahdollistaa pääsyn tiettyyn API:in), tai muuta tietoa, kuten tietomuodon (JSON).
    Bodyn sisältö (esim. POST-pyynnöissä): Joskus API vaatii tietojen lähettämisen pyynnön mukana bodynä, erityisesti POST-pyynnöissä.

Voit lukea lisää HTTP-protokollasta [täältä](https://www.lonti.com/blog/understanding-http-methods-in-rest-api-development)

 
## JSON

HTTP-protokolla käyttää usein JSON tiedostoa tiedon palauttamiseen.

JSON koostuu avaimen ja arvon pareista, jotka esittävät tietoja tietyssä muodossa:

**Avaimet** ovat **merkkijonoja (string)**, jotka kertovat, mitä tieto edustaa.
   
**Arvot** voivat olla useita erilaisia tietotyyppejä, kuten numeroita, merkkijonoja, totuusarvoja, taulukoita tai jopa toisia objekteja.

Esimerkki JSON-datasta:
```JSON
{
"name": "Helsinki",
"temperature": 15.2,
"weather": { "description": "clear sky", "humidity": 45 },
"forecast": ["sunny", "cloudy", "rainy"] 
}
```

Rakenteen osat:

    Objekti: JSON alkaa ja päättyy aaltosulkeisiin {}.
    Avaimen ja arvon pari: Esitetty muodossa "avain": arvo.
    Sisäkkäiset objektit: Objekti voi sisältää toisen objektin, kuten "weather".
    Taulukko: Tiedot voivat olla listana, kuten "forecast".


## Esimerkki HTTP-pyynnöstä

 
Pyyntö:
```URL
GET https://api.openweathermap.org/data/2.5/weather?q=Helsinki&appid=YOUR_API_KEY
```
Palautus:
```JSON
{
  "weather": [
    {
      "description": "clear sky"
    }
  ],
  "main": {
    "temp": 15.2
  },
  "name": "Helsinki"
}
```
