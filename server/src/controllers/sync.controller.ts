import type { Request, Response } from "express";
import { syncService } from "../services/sync.service";
import { NotFoundError } from "../errors/app.error"; // Ajusta esta ruta al nombre exacto de tu archivo en src/errors/

export const syncController = {
  async syncLibrary(req: Request, res: Response) {
    const { steamId } = req.body;

    try {
      const result = await syncService.syncLibrary(steamId);
      res.status(200).json(result);
    } catch (err) {
      if (err instanceof NotFoundError) {
        res.status(404).json({ error: { message: err.message } });
        return;
      }
      throw err;
    }
  },
};
