import { Client, GatewayIntentBits } from "discord.js";
import { config } from "./configs/config.ts";
import { events } from "./discord/index.ts";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.DirectMessages
  ]
});

for (const event of events) {
  client.on(event.name, (...args) => void (event.run as any)(...args));
}

client.login(config.BOT_TOKEN).catch(error => {
  console.error(error);
  process.exit(1);
});
