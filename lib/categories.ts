/** Pull Aggro menu: Latest + Community with expandable sections and sub-links */

type TreeChild = { id: string; slug: string; name: string };
type CategoryParent = { id: string; name: string; menuSection: string; children: TreeChild[] };

export const CATEGORY_TREE: CategoryParent[] = [
  {
    id: "featured-news",
    name: "Featured News",
    menuSection: "latest",
    children: [
      { id: "latest-news", slug: "latest-news", name: "Latest News" },
      { id: "latest-videos", slug: "latest-videos", name: "Latest Videos" },
      { id: "trending-discussions", slug: "trending-discussions", name: "Trending Discussions" },
    ],
  },
  {
    id: "rpg",
    name: "RPG",
    menuSection: "community",
    children: [
      { id: "open-world-rpg", slug: "open-world-rpg", name: "Open World RPG" },
      { id: "action-rpg", slug: "action-rpg", name: "Action RPG" },
      { id: "jrpg", slug: "jrpg", name: "JRPG" },
      { id: "crpg", slug: "crpg", name: "CRPG" },
      { id: "roguelike-rpg", slug: "roguelike-rpg", name: "Roguelike RPG" },
    ],
  },
  {
    id: "mmorpg",
    name: "MMORPG",
    menuSection: "community",
    children: [
      { id: "fantasy-mmorpg", slug: "fantasy-mmorpg", name: "Fantasy MMORPG" },
      { id: "sci-fi-mmorpg", slug: "sci-fi-mmorpg", name: "Sci-Fi MMORPG" },
      { id: "sandbox-mmorpg", slug: "sandbox-mmorpg", name: "Sandbox MMORPG" },
      { id: "free-to-play-mmorpg", slug: "free-to-play-mmorpg", name: "Free-to-Play MMORPG" },
    ],
  },
  {
    id: "shooter",
    name: "Shooter",
    menuSection: "community",
    children: [
      { id: "fps", slug: "fps", name: "First-Person Shooter (FPS)" },
      { id: "third-person-shooter", slug: "third-person-shooter", name: "Third-Person Shooter" },
      { id: "tactical-shooter", slug: "tactical-shooter", name: "Tactical Shooter" },
      { id: "hero-shooter", slug: "hero-shooter", name: "Hero Shooter" },
      { id: "extraction-shooter", slug: "extraction-shooter", name: "Extraction Shooter" },
    ],
  },
  {
    id: "action-adventure",
    name: "Action & Adventure",
    menuSection: "community",
    children: [
      { id: "open-world-adventure", slug: "open-world-adventure", name: "Open World Adventure" },
      { id: "story-driven-games", slug: "story-driven-games", name: "Story-Driven Games" },
      { id: "stealth-games", slug: "stealth-games", name: "Stealth Games" },
      { id: "soulslike-games", slug: "soulslike-games", name: "Soulslike Games" },
    ],
  },
  {
    id: "strategy",
    name: "Strategy",
    menuSection: "community",
    children: [
      { id: "rts", slug: "rts", name: "Real-Time Strategy (RTS)" },
      { id: "turn-based-strategy", slug: "turn-based-strategy", name: "Turn-Based Strategy" },
      { id: "grand-strategy", slug: "grand-strategy", name: "Grand Strategy" },
      { id: "tactical-strategy", slug: "tactical-strategy", name: "Tactical Strategy" },
    ],
  },
  {
    id: "simulation",
    name: "Simulation",
    menuSection: "community",
    children: [
      { id: "life-simulation", slug: "life-simulation", name: "Life Simulation" },
      { id: "city-builders", slug: "city-builders", name: "City Builders" },
      { id: "management-games", slug: "management-games", name: "Management Games" },
      { id: "sandbox-simulators", slug: "sandbox-simulators", name: "Sandbox Simulators" },
    ],
  },
  {
    id: "survival",
    name: "Survival",
    menuSection: "community",
    children: [
      { id: "survival-crafting", slug: "survival-crafting", name: "Survival Crafting" },
      { id: "zombie-survival", slug: "zombie-survival", name: "Zombie Survival" },
      { id: "open-world-survival", slug: "open-world-survival", name: "Open World Survival" },
      { id: "hardcore-survival", slug: "hardcore-survival", name: "Hardcore Survival" },
    ],
  },
  {
    id: "sports",
    name: "Sports",
    menuSection: "community",
    children: [
      { id: "football-games", slug: "football-games", name: "Football Games" },
      { id: "basketball-games", slug: "basketball-games", name: "Basketball Games" },
      { id: "soccer-games", slug: "soccer-games", name: "Soccer Games" },
      { id: "golf-games", slug: "golf-games", name: "Golf Games" },
    ],
  },
  {
    id: "racing",
    name: "Racing",
    menuSection: "community",
    children: [
      { id: "arcade-racing", slug: "arcade-racing", name: "Arcade Racing" },
      { id: "simulation-racing", slug: "simulation-racing", name: "Simulation Racing" },
      { id: "open-world-racing", slug: "open-world-racing", name: "Open World Racing" },
      { id: "kart-racing", slug: "kart-racing", name: "Kart Racing" },
    ],
  },
  {
    id: "fighting",
    name: "Fighting",
    menuSection: "community",
    children: [
      { id: "competitive-fighting", slug: "competitive-fighting", name: "Competitive Fighting" },
      { id: "arena-fighters", slug: "arena-fighters", name: "Arena Fighters" },
      { id: "platform-fighters", slug: "platform-fighters", name: "Platform Fighters" },
    ],
  },
  {
    id: "indie-games",
    name: "Indie Games",
    menuSection: "community",
    children: [
      { id: "indie-rpgs", slug: "indie-rpgs", name: "Indie RPGs" },
      { id: "indie-platformers", slug: "indie-platformers", name: "Indie Platformers" },
      { id: "indie-strategy", slug: "indie-strategy", name: "Indie Strategy" },
      { id: "experimental-games", slug: "experimental-games", name: "Experimental Games" },
    ],
  },
];

export const MENU_SECTIONS = [
  { id: "latest", name: "Latest", sortOrder: 0 },
  { id: "community", name: "Community", sortOrder: 1 },
];

export const ALL_CATEGORY_IDS = CATEGORY_TREE.flatMap((c) => c.children.map((ch) => ch.id));

export function getCategoryById(id: string): { parent: CategoryParent; child: TreeChild } | null {
  for (const parent of CATEGORY_TREE) {
    const child = parent.children.find((ch) => ch.id === id);
    if (child) return { parent, child };
  }
  return null;
}
