import { Badge } from "~/components/ui/badge";
import type { PokemonSpeciesItem } from "~/lib/schemas";

interface PokemonCardProps {
  pokemon: PokemonSpeciesItem;
}

const TYPE_BG: Record<string, string> = {
  electric: "bg-[#FFCB05] text-[#1A1918]",
  fire: "bg-[#FF9D47] text-white",
  water: "bg-[#58ABF6] text-white",
  grass: "bg-[#78C850] text-white",
  poison: "bg-[#A040A0] text-white",
  normal: "bg-[#EDECEA] text-[#1A1918]",
  bug: "bg-[#A8B820] text-white",
  flying: "bg-[#A890F0] text-white",
  psychic: "bg-[#F85888] text-white",
  rock: "bg-[#B8A038] text-white",
  ground: "bg-[#E0C068] text-[#1A1918]",
  ice: "bg-[#98D8D8] text-[#1A1918]",
  dragon: "bg-[#7038F8] text-white",
  ghost: "bg-[#705898] text-white",
  dark: "bg-[#705848] text-white",
  steel: "bg-[#B8B8D0] text-[#1A1918]",
  fairy: "bg-[#EE99AC] text-white",
  fighting: "bg-[#C03028] text-white",
};

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const displayNumber = String(pokemon.external_id).padStart(4, "0");
  const displayName = capitalize(pokemon.name);

  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#E5E4E1] bg-white px-3 py-2.5 sm:px-3.5 sm:py-3 lg:px-5 lg:py-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <div className="size-12 sm:size-[52px] lg:size-[60px] rounded-full bg-[#D9EDF9] flex items-center justify-center shrink-0 overflow-hidden">
          {pokemon.front_default_sprite ? (
            <img
              src={pokemon.front_default_sprite}
              alt={pokemon.name}
              className="size-full object-cover"
            />
          ) : (
            <span className="text-lg font-bold text-[#1A1918]">
              {displayName.charAt(0)}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-[15px] lg:text-base font-semibold text-[#1A1918] truncate">
            {displayName}
          </span>
          <span className="text-xs lg:text-sm font-medium text-[#6D6C6A]">
            #{displayNumber}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1 lg:gap-2 shrink-0">
        {pokemon.types.map((type) => {
          const key = type.toLowerCase();
          return (
            <Badge key={key} className={TYPE_BG[key] ?? TYPE_BG.normal}>
              {type.toUpperCase()}
            </Badge>
          );
        })}
      </div>
    </div>
  );
}
