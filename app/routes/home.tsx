import { useState } from "react";
import type { Route } from "./+types/home";
import { PageHeader } from "~/features/pokemon/components/PageHeader";
import { FilterSection } from "~/features/pokemon/components/FilterSection";
import { PokemonCard } from "~/features/pokemon/components/PokemonCard";
import { usePokemonSpecies } from "~/features/pokemon/hooks/use-pokemon-species";
import { useIntersectionObserver } from "~/lib/hooks";
import { useDebounce } from "~/lib/use-debounce";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "PokéTeam" },
    { name: "description", content: "Build your dream Pokémon team" },
  ];
}

export default function Home() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const debouncedName = useDebounce(name, 400);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = usePokemonSpecies({ name: debouncedName, type });

  const pokemons = data?.pages.flatMap((page) => page.items) ?? [];

  const sentinelRef = useIntersectionObserver(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, !!hasNextPage);

  return (
    <div className="p-4 max-w-md mx-auto flex flex-col gap-4 bg-white">
      <PageHeader title="POKEMONS" subtitle="Monte seu time ideal no estilo treinador" />
      <FilterSection
        name={name}
        onNameChange={setName}
        type={type}
        onTypeChange={setType}
      />

      {isLoading && (
        <p className="text-sm text-[#6D6C6A] text-center py-8">Carregando...</p>
      )}

      {isError && (
        <p className="text-sm text-red-500 text-center py-4">
          Erro: {error.message}
        </p>
      )}

      <div className="flex flex-col gap-3">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      {isFetchingNextPage && (
        <p className="text-sm text-[#6D6C6A] text-center py-4">Carregando mais...</p>
      )}

      <div ref={sentinelRef} className="h-1" />
    </div>
  );
}
