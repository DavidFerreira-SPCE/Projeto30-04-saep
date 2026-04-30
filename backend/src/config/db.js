const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "banco2026",
  password: "wcc@2023",
  port: 5432,
});

pool
  .connect()
  .then(() => console.log("Conectado ao database"))
  .catch(() => console.error("Erro de conexão", err));

module.exports = pool;
