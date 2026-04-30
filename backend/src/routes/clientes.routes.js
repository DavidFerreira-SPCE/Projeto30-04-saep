const express = require("express");
const router = express.Router();
const clientesController = require("../controllers/clientescontrollers");

router.get("/:cpf", clientesController.listarPorCPF);
router.get("/", clientesController.listar);
router.post("/", clientesController.criar);
router.put("/", clientesController.atualizar);
router.delete("/", clientesController.deletar);
module.exports = router;
