import { z } from "zod";

export const baseStatsSchema = z.object({
  hp: z.number(),
  attack: z.number(),
  defense: z.number(),
  special_attack: z.number(),
  special_defense: z.number(),
  speed: z.number(),
});

export const pokemonSpeciesItemSchema = z.object({
  id: z.number(),
  external_id: z.number(),
  name: z.string(),
  base_stats: baseStatsSchema,
  types: z.array(z.string()),
  front_default_sprite: z.string(),
});

export const pokemonSpeciesResponseSchema = z.object({
  items: z.array(pokemonSpeciesItemSchema),
  next_cursor: z.string().nullable(),
});

export const movementSchema = z.object({
  name: z.string().transform((str) => str.toUpperCase()),
  power: z.number(),
  accuracy: z.number(),
  description: z.string(),
  pp: z.number(),
  type: z.string().transform((str) => str.toUpperCase()),
});

export const movementsResponseSchema = z.array(movementSchema);

export type BaseStats = z.infer<typeof baseStatsSchema>;
export type PokemonSpeciesItem = z.infer<typeof pokemonSpeciesItemSchema>;
export type PokemonSpeciesResponse = z.infer<typeof pokemonSpeciesResponseSchema>;
export type Movement = z.infer<typeof movementSchema>;
