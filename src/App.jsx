import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    // C'est ici que vous ferez votre appel fetch pour récupérer la liste des Pokémon.
    // N'oubliez pas d'utiliser async/await !
  }, []);

  return (
    <div className="App">
      <h1>Pokémon Liste</h1>
      <ul>
        {/* C'est ici que vous afficherez la liste des Pokémon */}
      </ul>
    </div>
  );
}

export default App;