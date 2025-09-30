# Tehtävä 1: Ohjelmointisanonnat

Jatketaan osassa 2 toteuttamaamme ohjelmointivitsit tehtävää.

1.1: Tee ohjelmalle backend, jossa on lista ohjelmointivitsejä. Voit hyödyntää alla olevaa mallia.

```js
quotes = [
  {
    "author":"Fred Brooks",
    "quote":"Very good professional programmers are ten times as productive as poor ones, at same training and two-year experience level."
  },
  {
    "author":"Ward Cunningham",
    "quote":"It was a turning point in my programming career when I realized that I didn't have to win every argument."
  },
  {
    "author":"Bob Frankston",
    "quote":"Ideas don't disappear. They change form, they merge with other ideas."
  },
  {
    "author":"Toru Iwatani",
    "quote":"I'm interested in creating images that communicate with people."
  },
  {
    "author":"Daniel T. Barry",
    "quote":"A team of highly competent programmers who are also highly territorial, egotistical politicians will fail while a team of equally competent programmers, who are also egoless, cooperative, team players will succeed."
  },
  {
    "author":"Bill Gates",
    "quote":"We're no longer in the days where everything is super well crafted. But at the heart of the programs that make it to the top, you'll find that the key internal code was done by a few people who really know what they were doing."
  },
  {
    "author":"Donald Knuth",
    "quote":"The more varieties of different kinds of notations are still useful — don’t only read the people who code like you."
  },
  {
    "author":"Marijn Haverbeke",
    "quote":"A program is a building of thought. It is costless to build, it is weightless, and it grows easily under our typing hands. But without care, a program’s size and complexity will grow out of control, confusing even the person who created it."
  },
  {
    "author":"Martin Fowler",
    "quote":"Any fool can write code that a computer can understand. Good programmers write code that humans can understand."
  },
  {
    "author":"Carl Friedrich Gauss",
    "quote":"I am never satisfied until I have said as much as possible in a few words, and writing briefly takes far more time than writing at length."
  }
]
```

1.2: Muuta ohjelman toimintaa siten että API kutsu ei mene Programming quotes API:lle, vaan kutsut omaa rajapintaasi. Toteuta rajapinnan endpoint. Rajapintasi pitäisi palauttaa satunnainen sanonta backendissä olevasta listasta. Mieti mikä HTTP-pyyntö on sopiva tässä tapauksessa

1.3: Lisää nettisivulle lomake, jossa on kentät author ja quote.  

1.4: Tee backendiin uusi endpoint, jonka avulla voidaan lisätä uusi sanonta listaan. Kutsu kyseistä backendia kun lomake on lähetetään. Valitse sopiva HTTP-pyyntö

# Tehtävä 2: Pelikirjasto

2.1: Toteuta sivu, jossa on lista videopelejä ja käyttäjän läpipeluuprosentti. Lisäksi nettisivulla on lomake, jolla käyttäjä voi lisätä uuden pelin ja prosentin kyseiselle pelille. Tässä osassa riittää pelkkä front end ja tiedot voi tallentaa listaan front endin sisällä.

2.2: Lisää ohjelmalle backend ja siirrä lista, jossa tiedot on tallennettuna, backendin puolelle. Toteuta rajapinta frontin ja endin välille. Toteuta endpoint, jonka avulla voidaan hakea kaikki pelit.

2.3: Toteuta uusi endpoint, jonka avulla voimme lisätä uuden pelin listaan. Varmista että muutos päivittyy myös frontendin puolella ja näkyy sivun listassa.

2.4: Lisää nettisivun listaan pelin nimen ja läpipeluuprosentin perään nappi, jolla voidaan poistaa kyseinen peli. Toteuta backendin puolella sopiva endpoint, jolla voidaan poistaa peli listasta.

2.5: Lisää ominaisuus mikä muuttaa pelin läpipeluuprosentin, jos käyttäjä yrittää lisätä uutta peliä jo olemassa olevalla nimellä. Toteuta ominaisuudelle sopiva endpoint backendin puolella. Lisää frontendin puolelle ominaisuus, jossa pelin nimeä klikatessa, kyseisen pelin nimi sekä läpipeluuprosentti täyttyy sivun lomakkeelle automaattisesti.

# Tehtävä 3: Oma projekti

Suunnittele ja toteuta oma projekti, missä on frontend ja backend eroteltu toisistaan ja niiden välillä on rajapinta. Projektin ei tarvitse olla laaja, mutta sen täytyy sisältää rajapinta jolla on vähintään 3 endpointtia. 
