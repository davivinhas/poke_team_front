import { useState } from "react";
import { Search, Users, Package } from "lucide-react";
import type { Route } from "./+types/home";
import { Pill } from "~/components/ui/pill";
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

type Tab = "pokemons" | "teams" | "items";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("pokemons");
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
    <div className="min-h-screen bg-[#F5F5F0] flex">
      {/* Sidebar Navigation - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-[#E5E4E1] sticky top-0 h-screen p-6 gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#2A75BB] flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-lg font-bold text-[#1A1918]">PokéTeam</span>
        </div>

        <nav className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("pokemons")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === "pokemons"
                ? "bg-[#2A75BB] text-white"
                : "text-[#6D6C6A] hover:bg-[#F5F5F0]"
            }`}
          >
            <Search className="size-5" />
            Pokémons
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("teams")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === "teams"
                ? "bg-[#2A75BB] text-white"
                : "text-[#6D6C6A] hover:bg-[#F5F5F0]"
            }`}
          >
            <Users className="size-5" />
            Meus Times
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("items")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === "items"
                ? "bg-[#2A75BB] text-white"
                : "text-[#6D6C6A] hover:bg-[#F5F5F0]"
            }`}
          >
            <Package className="size-5" />
            Itens
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-x-hidden">
        <div className="p-4 pb-24 sm:p-6 lg:p-8 lg:pb-8 w-full max-w-7xl mx-auto flex flex-col gap-4 lg:gap-6">
          {activeTab === "pokemons" && (
            <>
              <PageHeader
                title="POKEMONS"
                subtitle="Monte seu time ideal no estilo treinador"
              />
              <FilterSection
                name={name}
                onNameChange={setName}
                type={type}
                onTypeChange={setType}
              />

              {isLoading && (
                <p className="text-sm text-[#6D6C6A] text-center py-8 lg:py-12">
                  Carregando...
                </p>
              )}

              {isError && (
                <p className="text-sm text-red-500 text-center py-4">
                  Erro: {error.message}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
                {pokemons.map((pokemon) => (
                  <PokemonCard key={pokemon.id} pokemon={pokemon} />
                ))}
              </div>

              {isFetchingNextPage && (
                <p className="text-sm text-[#6D6C6A] text-center py-4">
                  Carregando mais...
                </p>
              )}

              <div ref={sentinelRef} className="h-1" />
            </>
          )}
        </div>
      </main>

      {/* Bottom Navigation - Mobile Only */}
      <div className="fixed bottom-6 left-4 right-4 z-50 lg:hidden">
        <Pill>
          <Pill.Tab
            icon={Search}
            label="POKEMONS"
            active={activeTab === "pokemons"}
            onClick={() => setActiveTab("pokemons")}
          />
          <Pill.Tab
            icon={Users}
            label="MEUS TIMES"
            active={activeTab === "teams"}
            onClick={() => setActiveTab("teams")}
          />
          <Pill.Tab
            icon={Package}
            label="ITENS"
            active={activeTab === "items"}
            onClick={() => setActiveTab("items")}
          />
        </Pill>
      </div>
    </div>
  );
}
