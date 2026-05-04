import { Router } from "express";
import produtoControllers from "../controllers/produtoControllers.js";

const router = Router();

router.post("/", produtoControllers.criarProduto);

router.put("/:id", produtoControllers.editarProduto);

router.delete("/:id", produtoControllers.excluirProduto);

router.get("/", produtoControllers.listarProdutos);

export default router;