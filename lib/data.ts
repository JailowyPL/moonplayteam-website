export type ProjectCategory = "Modpacks" | "Mods" | "Resource Packs";

export type Project = {
  slug: string;
  name: string;
  listingName: string;
  category: ProjectCategory;
  description: string;
  image: string;
  imageAlt: string;
  bannerImage?: string;
  minecraftVersions: string[];
  loaders: string[];
  platforms: {
    curseforge?: string;
    modrinth?: string;
  };
  documentation?: string;
  highlights?: string[];
  notice?: string;
  status?: "Discontinued";
  featured?: boolean;
};

export const moonplayLogo =
  "https://cdn.modrinth.com/data/OMeJQFsT/902dcb93bb21aa285cabc8a904f921e957fecba5_96.webp";
export const docsHome = "https://moonplay-team.gitbook.io/moonplay-team";
export const discordUrl = "https://discord.gg/2gQGYw3qfF";

export const profiles = [
  { name: "Modrinth", url: "https://modrinth.com/user/MoonPlayTeam" },
  { name: "CurseForge", url: "https://www.curseforge.com/members/moonplayteam/projects" },
];

export const catalogSources = [
  "https://api.cfwidget.com/author/101302874",
  "https://api.modrinth.com/v2/user/MoonPlayTeam/projects",
  "https://moonplay-team.gitbook.io/moonplay-team/llms.txt",
];

export const projects: Project[] = [
  {
    slug: "light-craft",
    name: "Light Craft",
    listingName: "Light Craft - FPS Boost Max",
    category: "Modpacks",
    description:
      "A performance-focused modpack with shader support, zoom, dynamic lighting and cape support.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/1527/131/256/256/638991745914431228_animated.gif",
    imageAlt: "Light Craft's official animated CurseForge project icon",
    bannerImage:
      "https://www.bisecthosting.com/images/CF/Light_Craft_new/BH_Light_Craft_header.gif",
    minecraftVersions: [
      "1.19.4", "1.20", "1.20.1", "1.21.4", "1.21.5", "1.21.6", "1.21.7",
      "1.21.9", "1.21.10", "1.21.11", "26.1", "26.1.1", "26.1.2", "26.2",
      "26.3", "26.4", "26.4.1",
    ],
    loaders: ["Fabric", "Forge"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/modpacks/lightcraftproject",
      modrinth: "https://modrinth.com/modpack/lightcraft",
    },
    documentation: "/docs/our-modpacks/light-craft/",
    highlights: [
      "The team documents shader support, zoom and dynamic lighting.",
      "A server pack and optional mod additions are described in the official project materials.",
    ],
    featured: true,
  },
  {
    slug: "constructa",
    name: "Constructa",
    listingName: "Constructa | The Ultimate Building Pack",
    category: "Modpacks",
    description:
      "A building-focused modpack with decorative blocks, building tools and performance improvements.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/1646/374/256/256/639051321215495583.webp",
    imageAlt: "Constructa's official CurseForge project icon",
    bannerImage:
      "https://www.bisecthosting.com/images/CF/CONSTRUCTA/MP_CONSTRUCTA_Header.webp",
    minecraftVersions: ["1.21.1"],
    loaders: ["NeoForge"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/modpacks/constructa",
    },
    documentation: "/docs/our-modpacks/constructa/",
    highlights: [
      "Decorative blocks, building tools and quality-of-life additions.",
      "The project is aimed at survival bases, creative builds and multiplayer building.",
    ],
    featured: true,
  },
  {
    slug: "newcraft-2",
    name: "NewCraft 2",
    listingName: "NewCraft 2 | Minecraft is boring? Never with NewCraft!",
    category: "Modpacks",
    description:
      "A survival modpack with quests, exploration, technology, Create and additional dimensions.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/1602/804/256/256/639035393737086930.webp",
    imageAlt: "NewCraft 2's official CurseForge project icon",
    bannerImage:
      "https://www.bisecthosting.com/images/CF/NewCraft_2/BH_NewCraft_2_header.webp",
    minecraftVersions: ["1.21.1"],
    loaders: ["NeoForge"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/modpacks/newcraft-ii",
    },
    documentation: "/docs/our-modpacks/newcraft-2/",
    highlights: [
      "Quest progression, biomes, dungeons and extra dimensions.",
      "Technology and automation systems, including Create.",
    ],
    notice: "The official documentation marks NewCraft 2 as beta and recommends backing up worlds before updates.",
    featured: true,
  },
  {
    slug: "light-craft-lite",
    name: "Light Craft LITE",
    listingName: "Original Light Craft, but without any add-ons",
    category: "Modpacks",
    description:
      "A lighter Light Craft setup that leaves out the extra add-ons and can be extended with your own mods.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/798/611/256/256/638160517109224310.png",
    imageAlt: "Light Craft LITE's official CurseForge project icon",
    bannerImage: "https://www.bisecthosting.com/images/CF/Light_Craft/BH_LC_HEADER.png",
    minecraftVersions: ["1.19.4", "1.21.5", "1.21.10", "1.21.11", "26.1", "26.3"],
    loaders: ["Fabric"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/modpacks/lightcraftprojectlite",
    },
    documentation: "/docs/our-modpacks/light-craft-lite/",
  },
  {
    slug: "newcraft-1",
    name: "NewCraft 1",
    listingName: "NewCraft 1 - Minecraft is boring? Never with NewCraft! Now with Quests!",
    category: "Modpacks",
    description:
      "A survival modpack with quests, technology, Create, new biomes, dungeons, mobs and additional dimensions.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/598/476/256/256/637976566170609241.png",
    imageAlt: "NewCraft 1's official CurseForge project icon",
    bannerImage: "https://www.bisecthosting.com/images/CF/NewCraft/bh_NC_header.png",
    minecraftVersions: ["1.18", "1.18.1", "1.19", "1.19.2"],
    loaders: ["Fabric"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/modpacks/newcraft-fabric",
    },
    documentation: "/docs/our-modpacks/newcraft-1/",
  },
  {
    slug: "newcraft-forge-1-18",
    name: "NewCraft Forge 1.18",
    listingName: "NewCraft [ FORGE ] - 1.18.1",
    category: "Modpacks",
    description:
      "A Vanilla+ survival pack for Forge with exploration, farming, pets, building blocks and quality-of-life mods.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/469/135/256/256/637754212830061186.png",
    imageAlt: "NewCraft Forge's official CurseForge project icon",
    bannerImage: "https://www.bisecthosting.com/images/CF/Newcraft_Forge/BH_NF_HEADER.png",
    minecraftVersions: ["1.18.1"],
    loaders: ["Forge"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/modpacks/newcraft-forge",
    },
    documentation: "/docs/our-modpacks/newcraft-forge-1.18/",
    status: "Discontinued",
  },
  {
    slug: "lc-client",
    name: "LC Client",
    listingName: "LC Client [ Light Craft Client ]",
    category: "Modpacks",
    description:
      "A Minecraft client built on Light Craft, with performance optimizations and additional client features.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/2174/946/256/256/639294234956234406.png",
    imageAlt: "LC Client's official CurseForge project icon",
    bannerImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnTZc0krzdcFqsxlxE3WPVyTBp-dGYeaBSNozreXcIjpaca7962S_eFnsDxbW_xGgJb1GWyJbdD610fiPlRGnSEn9fT5MhTOTnIALZ4vHZgzmbJX_pj-XIQX7HmA0UxIVd7-msplxUvm-2zjjf56HjOeZn5b2TbGOkDXd-q9PZQ4GFB8uUcWuKVQmHWcTc/s1600/Minecraft%20Screenshot%202026.11.05%20-%2019.15.25.14.png",
    minecraftVersions: ["26.3"],
    loaders: ["Fabric"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/modpacks/lightcraftclient",
    },
    documentation: "/docs/lc-client/lc-client-light-craft-client/",
    highlights: [
      "The official description lists features such as Keystrokes and a custom crosshair.",
      "The documentation describes capes and emotes as free cosmetics.",
    ],
  },
  {
    slug: "modpack-core-essentials",
    name: "Modpack Core Essentials",
    listingName: "Modpack Core Essentials [ MCE ]",
    category: "Mods",
    description:
      "A client-side utility mod for customizing a modpack's window and welcome screen.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/1777/692/256/256/639128340302142737.png",
    imageAlt: "Modpack Core Essentials' official CurseForge project icon",
    bannerImage:
      "https://www.image2url.com/r2/default/images/1777236894592-81e091ef-c87c-4f75-a699-9738db99623c.png",
    minecraftVersions: [
      "1.20.1", "1.20.6", "1.21", "1.21.1", "1.21.3", "1.21.4", "1.21.5",
      "1.21.6", "1.21.8", "1.21.9", "1.21.10", "1.21.11", "26.1", "26.1.1",
      "26.1.2", "26.2", "26.3", "26.4", "26.4.1",
    ],
    loaders: ["Fabric", "Forge", "NeoForge"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/modpack-core-essentials",
      modrinth: "https://modrinth.com/project/modpack-core-essentials",
    },
    documentation: "/docs/our-mods/modpack-core-essentials/",
    highlights: [
      "Custom window title and icon.",
      "Configurable welcome screen and in-game settings through ModMenu.",
      "Client-side; no server installation is required.",
    ],
    featured: true,
  },
  {
    slug: "introcraft",
    name: "IntroCraft",
    listingName: "IntroCraft",
    category: "Mods",
    description:
      "A modpack utility that can play a trailer when the game starts.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/2309/18/256/256/639330484650449102.png",
    imageAlt: "IntroCraft's official CurseForge project icon",
    bannerImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJQOX1ifQFtW1fodWSOaPAfNgYlEvbjhNeESOJtEAxuYHoLBNoSxJCqZBykhwOy7Q7kHqUOrQO0hGqFeOwi8VyQ7dWIscCwJPuug7hYE7LEuiKYBdL9nxFGLDwMnB6cdE_SPMF9Z9HNVNfPA-dAMLdVmM-SCRwmms6wbvFB7jpvyoyBdkacgttlZZZo0o9/s1600/modbanner.png",
    minecraftVersions: ["1.21.1", "26.4", "26.4.1"],
    loaders: ["Fabric", "NeoForge"],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/introcraft",
    },
    documentation: "/docs/our-mods/introcraft/",
  },
  {
    slug: "ruby",
    name: "RUBY!",
    listingName: "RUBY!",
    category: "Resource Packs",
    description:
      "A resource pack that replaces emerald textures, including ores, blocks and villager-trading slots, with ruby designs.",
    image:
      "https://media.forgecdn.net/avatars/thumbnails/799/666/256/256/638162258054404498_animated.gif",
    imageAlt: "RUBY!'s official animated CurseForge project icon",
    bannerImage: "/docs-assets/212758b06071.png",
    minecraftVersions: [
      "1.6.1", "1.6.2", "1.6.4", "1.7.2", "1.7.3", "1.7.4", "1.7.5",
      "1.7.6", "1.7.7", "1.7.8", "1.7.9", "1.7.10", "1.8", "1.8.1",
      "1.8.2", "1.8.3", "1.8.4", "1.8.5", "1.8.6", "1.8.7", "1.8.8",
      "1.8.9", "1.9", "1.9.1", "1.9.2", "1.9.3", "1.9.4", "1.10",
      "1.10.1", "1.10.2", "1.11", "1.11.1", "1.11.2", "1.12", "1.12.1",
      "1.12.2", "1.13", "1.13.1", "1.13.2", "1.14", "1.14.1", "1.14.2",
      "1.14.3", "1.14.4", "1.15", "1.15.1", "1.15.2", "1.16", "1.16.1",
      "1.16.2", "1.16.3", "1.16.4", "1.16.5", "1.17", "1.17.1", "1.18",
      "1.18.1", "1.18.2", "1.19", "1.19.1", "1.19.2", "1.19.3", "1.19.4",
      "1.20", "1.20.1", "1.20.2", "1.20.3", "1.20.4", "1.20.5", "1.20.6",
      "1.21", "1.21.1", "1.21.2", "1.21.3", "1.21.4", "1.21.5", "1.21.6",
      "1.21.7", "1.21.8", "1.21.9", "1.21.10", "1.21.11", "26.1", "26.1.1",
      "26.1.2", "26.2", "26.3", "26.4", "26.4.1",
    ],
    loaders: [],
    platforms: {
      curseforge: "https://www.curseforge.com/minecraft/texture-packs/ruby",
    },
    documentation: "/docs/our-texturepacks/ruby/",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function projectHref(project: Project) {
  return `/projects/${project.slug}/`;
}
