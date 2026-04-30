const express = require("express");
const router = express.Router();
const veiculosController = require("../controllers/veiculoscontrollers");

router.get("/", veiculosController.listar);
router.get("/:placa", veiculosController.listarPorPlaca);
router.post("/", veiculosController.criar);
router.put("/:placa", veiculosController.atualizar);
router.delete("/:placa", veiculosController.deletar);

module.exports = router;
