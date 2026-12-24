import data from "./media.json";
type Media = { url: string; text: string; icon?: string; gallery: string[] };
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const alias: Record<string, string> = { lightcraft: "lightcraftfpsboostmax" };
const own: Record<string, string> = { lightcraft: "/media/lightcraftfpsboostmax-1.webp", ruby: "/docs-assets/212758b06071.png", modpackcoreessentials: "/docs-assets/99de310312cc.png" };
export const media = (name: string): Media | undefined => (data as Record<string, Media>)[alias[key(name)] ?? key(name)];
export const cover = (name: string) => own[key(name)] ?? media(name)?.gallery[0];
