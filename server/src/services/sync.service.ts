import { steamClient } from "../clients/steam.clients";
import { settingRepository } from "../repositories/setting.repository";
import { gameRepository } from "../repositories/game.repository";

export const syncService = {
  async syncLibrary(input: string) {
    const cleanInput = input.trim();
    const isSteamId = /^\d{17}$/.test(cleanInput);
    let steamId: string;
    if (isSteamId) {
      steamId = cleanInput;
    } else {
      steamId = await steamClient.resolveVanityUrl(cleanInput);
    }
    await settingRepository.upsert("steam_id", steamId);

    const steamGames = await steamClient.getOwnedGames(steamId);
    const existingGames = await gameRepository.findExistingSteamIds();
    const existingIds = new Set(existingGames.map((game) => game.steam_appid));

    let created = 0;
    let updated = 0;

    for (const game of steamGames) {
      await gameRepository.upsertFromSteam({
        steam_appid: game.appid,
        name: game.name,
        playtime_minutes: game.playtime_forever,
      });
      if (existingIds.has(game.appid)) {
        updated++;
      } else {
        created++;
      }
    }
    return {
      created,
      updated,
      total: steamGames.length,
    };
  },
};
