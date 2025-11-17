import { useState, useEffect, useCallback } from 'react';

const usePokemon = () => {
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getRandomPokemonId = () => {
    return Math.floor(Math.random() * 151) + 1;
  };

  const fetchRandomPokemon = useCallback(async () => {
    const randomId = getRandomPokemonId();
    const POKEAPI_URL = `https://pokeapi.co/api/v2/pokemon/${randomId}`;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(POKEAPI_URL);
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();

      const pokemon = {
        name: data.name.toUpperCase(),
        height: (data.height / 10).toFixed(1),
        weight: (data.weight / 10).toFixed(1),
        imageUrl: data.sprites.front_default,
        abilities: data.abilities.map(a => a.ability.name).join(', '),
        id: data.id
      };

      setPokemonData(pokemon);
    } catch (err) {
      setError('Cannot load Pokémon data 😔');
      console.error("Error loading Pokémon data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRandomPokemon();
  }, [fetchRandomPokemon]);

  return {
    data: pokemonData,
    loading,
    error,
    fetchRandomPokemon
  };
};

export default usePokemon;