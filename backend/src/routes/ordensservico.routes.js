const express = require("express");
const router = express.Router();
const ordensservicoController = require("../controllers/ordens_servicocontrollers");

router.get("/", ordensservicoController.listarTodos);
router.post("/", ordensservicoController.criar);
router.put("/", ordensservicoController.atualizarStatus);
module.exports = router;
