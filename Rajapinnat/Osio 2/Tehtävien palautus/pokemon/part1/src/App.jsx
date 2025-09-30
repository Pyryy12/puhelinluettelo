import { useState } from 'react';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchPokemon = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError('');
    setPokemon(null);

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchQuery.toLowerCase().trim()}`);
      
      if (!response.ok) {
        throw new Error('Pokémonia ei löytynyt');
      }

      const data = await response.json();
      setPokemon(data);
    } catch {
      setError('Pokémonia ei löytynyt. Tarkista nimi tai numero.');
    } finally {
      setLoading(false);
    }
  };
const playPokemonSound = () => {
  if (pokemon) {
    const audio = new Audio(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${pokemon.id}.ogg`);
    audio.play();
  }
};
const pokemonAttack = () => {
  if (pokemon) {
    pokemon.moves.slice(0,4).map((move, index) => (
      <li key={index}>{move.move.name}</li>
    ));
  }
};

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchPokemon();
    }
  };

  const goToPrevious = () => {
    if (pokemon && pokemon.id > 1) {
      setSearchQuery((pokemon.id - 1).toString());
      searchPokemonById(pokemon.id - 1);
    }
  };

  const goToNext = () => {
    if (pokemon) {
      setSearchQuery((pokemon.id + 1).toString());
      searchPokemonById(pokemon.id + 1);
    }
  };

  const searchPokemonById = async (id) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      
      if (!response.ok) {
        throw new Error('Pokémonia ei löytynyt');
      }

      const data = await response.json();
      setPokemon(data);
    } catch {
      setError('Pokémonia ei löytynyt.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Pokemon haku</h1>
      
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Hae pokemonia"
      />
      <button onClick={searchPokemon} disabled={loading}>
        {loading ? 'Haetaan' : 'Hae'}
      </button>

      {error && <p>{error}</p>}

      {pokemon && (
        <div>
          <div>
            <button onClick={goToPrevious} disabled={!pokemon || pokemon.id <= 1}>
               Edellinen
            </button>
            <button onClick={goToNext} disabled={!pokemon}>
              Seuraava 
            </button>
          <button onClick={playPokemonSound} disabled={!pokemon}>
            Toista ääni
            </button>
          </div>
          
          <h2>Pokémonin nimi: {pokemon.name}</h2>
          <p>Pokedex indeksi: #{pokemon.id}</p>



          
          <h3>Tyypit:</h3>
            
          
<ul>
  {pokemon.types.map((type, index) => (
    <li 
      key={index} 
      style={{
        color: type.type.name === 'fire' ? 'red' :
               type.type.name === 'water' ? 'blue' :
               type.type.name === 'grass' ? 'green' :
               type.type.name === 'electric' ? 'yellow' :
               type.type.name === 'poison' ? 'purple' :
               type.type.name === 'fairy' ? 'pink' :
               type.type.name === 'bug' ? 'olive' :
               type.type.name === 'ground' ? 'brown' :
               type.type.name === 'ice' ? 'cyan' :
               type.type.name === 'steel' ? 'gray' :
               type.type.name === 'fighting' ? 'orange' :
               type.type.name === 'psychic' ? 'violet' :
               type.type.name === 'dragon' ? 'indigo' :
               type.type.name === 'dark' ? 'darkgray' :
               'black'
      }}
    >
      {type.type.name}
    </li>
  ))}
</ul>
          <p>Paino: {pokemon.weight / 10} kg</p>
          <p>Korkeus: {pokemon.height / 10} m</p>
          <h3>Liikkeet: {pokemonAttack}</h3>
          <ul>
            {pokemon.moves.slice(0, 4).map((move, index) => (
              <li key={index}>{move.move.name}</li>
            ))}
          </ul>

          <h3>Statsit:</h3>
          <ul>
            {pokemon.stats.map((stat, index) => (
              <li key={index}>
                {stat.stat.name}: {stat.base_stat}
              </li>
            ))}
          </ul>


          <h3>Kuvat:</h3>
          <div>
            <div>
              <p>Normaali:</p>
              <img src={pokemon.sprites.front_default} alt="Normal" />
            </div>
            <div>
              <p>Shiny:</p>
              <img src={pokemon.sprites.front_shiny} alt="Shiny" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;