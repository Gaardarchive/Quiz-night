import type { HenrikCharacterConfig, HenrikId } from "@/types/henrik";
import { beaverHenrik } from "./beaver";
import { computerHenrik } from "./computer";
import { partyHenrik } from "./party";
import { rpgHenrik } from "./rpg";
import { sportsHenrik } from "./sports";

export const DEFAULT_HENRIK_ID: HenrikId = "party";

export const HENRIK_CHARACTERS: HenrikCharacterConfig[] = [
  partyHenrik,
  computerHenrik,
  sportsHenrik,
  rpgHenrik,
  beaverHenrik,
];

export const HENRIK_MAP: Record<HenrikId, HenrikCharacterConfig> = {
  computer: computerHenrik,
  sports: sportsHenrik,
  rpg: rpgHenrik,
  beaver: beaverHenrik,
  party: partyHenrik,
};

export function isHenrikId(value: string): value is HenrikId {
  return value in HENRIK_MAP;
}

export function getHenrikById(id: HenrikId): HenrikCharacterConfig {
  return HENRIK_MAP[id] ?? partyHenrik;
}
