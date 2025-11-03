import { Router } from "express";
import * as influencersController from '../controllers/influencersController.js'

const router = Router();

router.get("/", influencersController.listarTodos);
router.get("/:id", influencersController.listarUm);
router.post("/", influencersController.criar);
router.delete("/:id", influencersController.deletar);
router.put("/:id", influencersController.atualizar);

export default router;