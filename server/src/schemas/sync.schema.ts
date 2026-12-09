import { z } from "zod";

export const syncSteamSchema = z.object({
  steamId: z.string().trim().min(1, "Steam ID is required"),
});
