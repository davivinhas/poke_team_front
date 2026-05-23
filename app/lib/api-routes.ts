export const API_BASE_URL = "http://localhost:8000";

export const API_ROUTES = {
  pokemonSpecies: `${API_BASE_URL}/pokemon-species`,
  movements: `${API_BASE_URL}/movements`,
} as const;
