import { Collection } from "discord.js";
import sendPanel from "../commands/public/send-panel.ts";

export function loadCommands() {
  const commands = new Collection<string, any>();
  commands.set(sendPanel.data.name, sendPanel);
  return commands;
}

export function getCommandsJson(commands: Collection<string, any>) {
  return [...commands.values()].map(command => command.data.toJSON());
}
