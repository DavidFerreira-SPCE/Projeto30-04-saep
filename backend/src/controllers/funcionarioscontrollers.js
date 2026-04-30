const db = require("../config/db");
exports.listar = async (req, res) => {
  try {
    const { rows } = await db.query("SELECT * FROM funcionarios ORDER BY nome");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.criar = async (req, res) => {
  const { cpf, nome, funcionario, periodo } = req.body;
  try {
    const query =
      "INSERT INTO funcionarios (cpf, nome, funcionario, periodo) VALUES ($1, $2, $3, $4) RETURNING *";
    const { rows } = await db.query(query, [cpf, nome, funcionario, periodo]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(400).json({
      error: "Erro ao cadastrar funcionário. Verifique se o CPF é único.",
    });
  }
};

exports.atualizar = async (req, res) => {
  const { cpf } = req.params;
  const { nome, funcionario, periodo } = req.body;
  try {
    const query =
      "UPDATE funcionarios SET nome = $1, funcionario = $2, periodo = $3 WHERE cpf = $4 RETURNING *";
    const { rows } = await db.query(query, [nome, funcionario, periodo, cpf]);
    if (rows.length === 0)
      return res.status(404).json({ error: "Funcionário não encontrado" });
    res.json(rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletar = async (req, res) => {
  const { cpf } = req.params;
  try {
    await db.query("DELETE FROM funcionarios WHERE cpf = $1", [cpf]);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({
      error:
        "Não é possível deletar: funcionário possui ordens de serviço vinculadas.",
    });
  }
};
