const db = require("../config/db");

exports.listar = async (req, res) => {
  try {
    const { rows } = await db.query("SELECT * FROM servicos ORDER BY nome");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.criar = async (req, res) => {
  const { nome, descricao, valor_custo, tempo_estimado } = req.body;
  try {
    const query =
      "INSERT INTO servicos (nome, descricao, valor_custo, tempo_estimado) VALUES ($1, $2, $3, $4) RETURNING *";
    const { rows } = await db.query(query, [
      nome,
      descricao,
      valor_custo,
      tempo_estimado,
    ]);
    res.status(201).json(rows);
  } catch (err) {
    res
      .status(400)
      .json({ error: "Erro ao criar serviço. Verifique se o nome já existe." });
  }
};

exports.atualizar = async (req, res) => {
  const { id } = req.params; // Aqui usamos o ID numérico
  const { nome, descricao, valor_custo, tempo_estimado } = req.body;
  try {
    const query =
      "UPDATE servicos SET nome = $1, descricao = $2, valor_custo = $3, tempo_estimado = $4 WHERE id = $5 RETURNING *";
    const { rows } = await db.query(query, [
      nome,
      descricao,
      valor_custo,
      tempo_estimado,
      id,
    ]);

    if (rows.length === 0)
      return res.status(404).json({ error: "Serviço não encontrado" });
    res.json(rows);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletar = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM servicos WHERE id = $1", [id]);
    res.status(204).send();
  } catch (err) {
    res
      .status(400)
      .json({
        error: "Erro ao deletar: verifique se o serviço está em alguma OS.",
      });
  }
};
