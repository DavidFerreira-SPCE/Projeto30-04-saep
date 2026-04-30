const db = require("../config/db");

exports.listar = async (req, res) => {
  const { rows } = await db.query("SELECT * FROM veiculos");
  res.json(rows);
};

exports.listarPorPlaca = async (req, res) => {
  const { placa } = req.params;
  try {
    const { rows } = await db.query("SELECT * FROM veiculos WHERE placa = $1", [
      placa,
    ]);
    if (rows.length === 0)
      return res.status(404).json({ error: "Veículo não encontrado" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.criar = async (req, res) => {
  const { placa, modelo, cor, ano, tipo, cliente_cpf } = req.body;
  const query =
    "INSERT INTO veiculos (placa, modelo, cor, ano, tipo, cliente_cpf) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *";
  const { rows } = await db.query(query, [
    placa,
    modelo,
    cor,
    ano,
    tipo,
    cliente_cpf,
  ]);
  res.status(201).json(rows[0]);
};

exports.atualizar = async (req, res) => {
  const { placa } = req.params;
  const { modelo, cor, ano, tipo, cliente_cpf } = req.body;
  try {
    const query = `
      UPDATE veiculos 
      SET modelo = $1, cor = $2, ano = $3, tipo = $4, cliente_cpf = $5 
      WHERE placa = $6 RETURNING *`;
    const { rows } = await db.query(query, [
      modelo,
      cor,
      ano,
      tipo,
      cliente_cpf,
      placa,
    ]);

    if (rows.length === 0)
      return res.status(404).json({ error: "Veículo não encontrado" });
    res.json(rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletar = async (req, res) => {
  await db.query("DELETE FROM veiculos WHERE placa = $1", [req.params.placa]);
  res.status(204).send();
};
