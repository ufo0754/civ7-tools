export const LEADERS = [
  { id: "augustus", name: "Augustus", focus: "Culture / Expansion" },
  { id: "confucius", name: "Confucius", focus: "Science / Growth" },
  { id: "hatshepsut", name: "Hatshepsut", focus: "Culture / Wonders" },
  { id: "friedrich", name: "Friedrich", focus: "Military / Science" },
  { id: "ibn-battuta", name: "Ibn Battuta", focus: "Exploration / Flexible" },
  { id: "benjamin-franklin", name: "Benjamin Franklin", focus: "Science / Production" },
] as const;

export const ANTIQUITY_CIVS = [
  { id: "rome", name: "Rome", focus: "Expansion / Military" },
  { id: "egypt", name: "Egypt", focus: "Wonders / Rivers" },
  { id: "han", name: "Han", focus: "Science / Growth" },
  { id: "maya", name: "Maya", focus: "Science / Jungle" },
  { id: "persia", name: "Persia", focus: "Military / Gold" },
  { id: "maurya", name: "Maurya", focus: "Happiness / Culture" },
] as const;

export const EXPLORATION_CIVS = [
  { id: "abbasid", name: "Abbasid", focus: "Science / Economy", unlock: "Improve 3 Camel resources during Antiquity" },
  { id: "chola", name: "Chola", focus: "Trade / Naval", unlock: "Settle coastal city centers during Antiquity" },
  { id: "hawaii", name: "Hawai'i", focus: "Culture / Islands", unlock: "Settle on island chains or coastal tiles" },
  { id: "ming", name: "Ming", focus: "Science / Defense", unlock: "Historical Han route or high Science/Great Wall play" },
  { id: "norman", name: "Norman", focus: "Military / Culture", unlock: "Strong Horse/Cavalry & Iron presence" },
  { id: "inca", name: "Inca", focus: "Production / Mountains", unlock: "Settle near multiple Mountain ranges" },
] as const;

export const MODERN_CIVS = [
  { id: "america", name: "America", focus: "Economic / Production" },
  { id: "meiji", name: "Meiji Japan", focus: "Science / Production" },
  { id: "france", name: "French Empire", focus: "Culture / Military" },
  { id: "qing", name: "Qing", focus: "Economy / Trade" },
  { id: "prussia", name: "Prussia", focus: "Military / Diplomacy" },
  { id: "siam", name: "Siam", focus: "Culture / Diplomacy" },
] as const;

export const ADJACENCY_RULES = [
  { category: "Science & Production", terrain: "Resources", universal: "Wonders (+1 each)" },
  { category: "Food & Gold", terrain: "Coast & Navigable Rivers", universal: "Wonders (+1 each)" },
  { category: "Culture & Happiness", terrain: "Mountains & Natural Wonders", universal: "Wonders (+1 each)" },
] as const;
