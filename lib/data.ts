export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  name: string;
  type: string;
  doc: string;
  description?: string;
  highlights?: string[];
  specification?: string;
  status?: string;
  links?: ProjectLink[];
  featured?: boolean;
};

export const docsHome = "https://moonplay-team.gitbook.io/moonplay-team";
export const discordUrl = "https://discord.gg/2gQGYw3qfF";

export const profiles = [
  { name: "Modrinth", url: "https://modrinth.com/user/MoonPlayTeam" },
  { name: "CurseForge", url: "https://www.curseforge.com/members/moonplayteam/projects" },
];

export const featuredProjects: Project[] = [
  {
    slug: "light-craft",
    name: "Light Craft",
    type: "Modpack",
    doc: "/docs/our-modpacks/light-craft/",
    description:
      "A Minecraft modpack designed to maximize FPS without changing the game's mechanics.",
    highlights: [
      "Shader support, dynamic lighting and zoom",
      "Capes and OptiFine resource-pack support",
    ],
    links: [
      { label: "CurseForge", url: "https://www.curseforge.com/minecraft/modpacks/lightcraftproject" },
      { label: "Modrinth", url: "https://modrinth.com/modpack/lightcraft" },
      { label: "Light Craft wiki", url: "https://moonplay-team.gitbook.io/light-craft" },
    ],
    featured: true,
  },
  {
    slug: "constructa",
    name: "Constructa",
    type: "Modpack",
    doc: "/docs/our-modpacks/constructa/",
    description:
      "A modpack for builders, with decorative blocks and building tools alongside performance optimizations.",
    highlights: [
      "Decorative blocks, building tools and quality-of-life improvements",
      "Designed for survival bases, creative builds and multiplayer projects",
    ],
    specification: "Minecraft 1.21.1 · NeoForge",
    links: [
      { label: "CurseForge", url: "https://www.curseforge.com/minecraft/modpacks/constructa" },
    ],
    featured: true,
  },
  {
    slug: "newcraft-2",
    name: "NewCraft 2",
    type: "Modpack",
    doc: "/docs/our-modpacks/newcraft-2/",
    description:
      "A large modpack for long survival worlds, combining quests, exploration, technology and Create.",
    highlights: [
      "Quests, new biomes, dungeons and extra dimensions",
      "Technology, automation and new mobs",
    ],
    specification: "Minecraft 1.21.1 · NeoForge",
    status: "Beta",
    links: [
      { label: "CurseForge", url: "https://www.curseforge.com/minecraft/modpacks/newcraft-ii" },
    ],
    featured: true,
  },
  {
    slug: "modpack-core-essentials",
    name: "Modpack Core Essentials",
    type: "Mod",
    doc: "/docs/our-mods/modpack-core-essentials/",
    description:
      "A lightweight, client-side utility mod that helps modpack creators customize their packs.",
    highlights: [
      "Custom game-window title and icon",
      "Configurable welcome screen and ModMenu integration",
    ],
    specification: "Client-side only · no server installation required",
    links: [
      { label: "Modrinth", url: "https://modrinth.com/project/modpack-core-essentials" },
    ],
    featured: true,
  },
];

export const additionalProjects: Project[] = [
  { slug: "light-craft-lite", name: "Light Craft LITE", type: "Modpack", doc: "/docs/our-modpacks/light-craft-lite/" },
  { slug: "newcraft-1", name: "NewCraft 1", type: "Modpack", doc: "/docs/our-modpacks/newcraft-1/" },
  { slug: "newcraft-forge-1-18", name: "NewCraft Forge 1.18", type: "Modpack", doc: "/docs/our-modpacks/newcraft-forge-1.18/" },
  { slug: "introcraft", name: "IntroCraft", type: "Mod", doc: "/docs/our-mods/introcraft/" },
  { slug: "pigs-can-poop", name: "Pigs Can Poop!", type: "Mod", doc: "/docs/our-mods/pigs-can-poop/" },
  { slug: "ruby", name: "RUBY!", type: "Texture pack", doc: "/docs/our-texturepacks/ruby/" },
  { slug: "lc-client", name: "LC Client", type: "Client", doc: "/docs/lc-client/lc-client-light-craft-client/" },
];

export const projects = [...featuredProjects, ...additionalProjects];

export function projectHref(project: Project) {
  return project.featured ? `/projects/${project.slug}/` : project.doc;
}
