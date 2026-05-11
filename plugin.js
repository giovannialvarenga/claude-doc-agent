export default function DocAgentPlugin() {
  return {
    config(cfg) {
      const commandsDir = new URL('./commands', import.meta.url).pathname;
      cfg.commandDirectories = [
        ...(cfg.commandDirectories || []),
        commandsDir
      ];
      return cfg;
    }
  };
}
