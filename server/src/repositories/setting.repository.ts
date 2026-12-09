import { prisma } from "../lib/prisma";

export const settingRepository = {
  async upsert(key: string, value: string) {
    return prisma.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  },
};
