const express = require("express");
const cors = require("cors");
const app = express();
const clientesRoutes = require("./routes/clientes.routes");
const funcionariosRoutes = require("./routes/funcionarios.routes");
const servicosRoutes = require("./routes/servicos.routes");
const veiculosRoutes = require("./routes/veiculos.routes");
const ordensservicoRoutes = require("./routes/ordensservico.routes");

app.use(cors());
app.use(express.json());
app.use("/clientes", clientesRoutes);
app.use("/funcionarios", funcionariosRoutes);
app.use("/servicos", servicosRoutes);
app.use("/veiculos", veiculosRoutes);
app.use("/ordensservico", ordensservicoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
