const express = require("express");
const router = express.Router();
const funcionariosController = require("../controllers/funcionarioscontrollers");

router.get("/", funcionariosController.listar);

module.exports = router;
