import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "~/lib/utils";
import { Input } from "~/components/ui/input";
import { Select } from "~/components/ui/select";

interface FilterSectionProps {
  name: string;
  onNameChange: (value: string) => void;
  type: string;
  onTypeChange: (value: string) => void;
}

const POKEMON_TYPES = [
  "normal", "fire", "water", "electric", "grass", "ice",
  "fighting", "poison", "ground", "flying", "psychic", "bug",
  "rock", "ghost", "dragon", "dark", "steel", "fairy",
];

export function FilterSection({ name, onNameChange, type, onTypeChange }: FilterSectionProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border border-[#E5E4E1] bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-[#1A1918]"
      >
        Filtros
        <ChevronDown
          className={cn(
            "size-4 text-[#6D6C6A] transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div className="flex flex-col gap-3 px-4 pb-4">
          <Input.Root>
            <Input.Icon icon={Search} className="text-[#9C9B99]" />
            <Input
              placeholder="Buscar por nome"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
            />
          </Input.Root>

          <Select
            value={type}
            onChange={(e) => onTypeChange(e.target.value)}
          >
            <option value="">Todos os tipos</option>
            {POKEMON_TYPES.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </Select>
        </div>
      )}
    </div>
  );
}
