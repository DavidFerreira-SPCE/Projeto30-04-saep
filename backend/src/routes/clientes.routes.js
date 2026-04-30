const express = require("express");
const router = express.Router();
const clientesController = require("../controllers/clientescontrollers");

router.get("/", clientesController.listarPorId);
router.get("/:cpf", clientesController.listar);
router.post("/", clientesController.criar);
router.put("/", clientesController.atualizar);
router.delete("/", clientesController.deletar);
module.exports = router;
