import { prisma } from "../lib/prisma";
import type { CreateGameInput, UpdateGameInput } from "../schemas/game.schema";

type CreateGameData = CreateGameInput & { source: "MANUAL" };

export const gameRepository = {
  findAll() {
    return prisma.game.findMany({
      orderBy: { id: "asc" },
    });
  },

  findById(id: number) {
    return prisma.game.findUnique({
      where: { id },
    });
  },

  create(data: CreateGameData) {
    return prisma.game.create({ data });
  },

  update(id: number, data: UpdateGameInput) {
    return prisma.game.update({
      where: { id },
      data,
    });
  },

  delete(id: number) {
    return prisma.game.delete({
      where: { id },
    });
  },

  async findExistingSteamIds() {
    return prisma.game.findMany({
      where: { steam_appid: { not: null } },
      select: { steam_appid: true },
    });
  },

  async upsertFromSteam(data: { steam_appid: number; name: string; playtime_minutes: number }) {
    return prisma.game.upsert({
      where: { steam_appid: data.steam_appid },
      update: {
        name: data.name,
        playtime_minutes: data.playtime_minutes,
      },
      create: {
        steam_appid: data.steam_appid,
        name: data.name,
        playtime_minutes: data.playtime_minutes,
        source: "steam",
      },
    });
  },
};
