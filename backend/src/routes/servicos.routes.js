const express = require("express");
const router = express.Router();
const servicosController = require("../controllers/servicoscontrollers");

router.get("/", servicosController.listar);
router.put("/", servicosController.criar);
router.post("/", servicosController.atualizar);
router.delete("/", servicosController.deletar);
module.exports = router;
