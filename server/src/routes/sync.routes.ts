import { Router } from "express";
import { validate } from "../middlewares/validate";
import { syncSteamSchema } from "../schemas/sync.schema";
import { syncController } from "../controllers/sync.controller";

export const syncRouter = Router();

syncRouter.post("/", validate(syncSteamSchema), syncController.syncLibrary);
