import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface Config {
  BOT_TOKEN: string;
  DISCORD_CLIENT_ID?: string;
  GUILD_ID?: string;
  owners?: string[];
}

const here = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(here, "..", "config.json");
export const config = JSON.parse(fs.readFileSync(configPath, "utf8")) as Config;

export default config;
