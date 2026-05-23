import { useInfiniteQuery, keepPreviousData } from "@tanstack/react-query";
import { API_ROUTES } from "~/lib/api-routes";
import { pokemonSpeciesResponseSchema } from "~/lib/schemas";

interface UsePokemonSpeciesParams {
  name: string;
  type: string;
}

export function usePokemonSpecies({ name, type }: UsePokemonSpeciesParams) {
  return useInfiniteQuery({
    queryKey: ["pokemon-species", name, type],
    initialPageParam: undefined as string | undefined,
    queryFn: async ({ pageParam }) => {
      const url = new URL(API_ROUTES.pokemonSpecies);
      if (pageParam) url.searchParams.set("cursor", pageParam);
      if (name) url.searchParams.set("name", name);
      if (type) url.searchParams.set("types", type);
      url.searchParams.set("limit", "10");

      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return pokemonSpeciesResponseSchema.parse(await res.json());
    },
    getNextPageParam: (lastPage) => lastPage.next_cursor || undefined,
    placeholderData: keepPreviousData,
  });
}
