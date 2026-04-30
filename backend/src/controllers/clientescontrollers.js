const db = require("../config/db");

exports.listarPorId = async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await db.query("SELECT * FROM clientes WHERE id = $1", [
      id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ erro: "Cliente não encontrado" });
    }

    res.json(rows[0]); // Retorna apenas o objeto do cliente, não a lista
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listar = async (req, res) => {
  const { rows } = await db.query("SELECT * FROM clientes ORDER BY nome");
  res.json(rows);
};

exports.criar = async (req, res) => {
  const { cpf, nome, telefone, email_contato } = req.body;
  const query =
    "INSERT INTO clientes (cpf, nome, telefone, email_contato) VALUES ($1, $2, $3, $4) RETURNING *";
  const { rows } = await db.query(query, [cpf, nome, telefone, email_contato]);
  res.status(201).json(rows[0]);
};

exports.atualizar = async (req, res) => {
  const { cpf } = req.params;
  const { nome, telefone, email_contato } = req.body;
  const query =
    "UPDATE clientes SET nome = $1, telefone = $2, email_contato = $3 WHERE cpf = $4 RETURNING *";
  const { rows } = await db.query(query, [nome, telefone, email_contato, cpf]);
  res.json(rows[0]);
};

exports.deletar = async (req, res) => {
  await db.query("DELETE FROM clientes WHERE cpf = $1", [req.params.cpf]);
  res.status(204).send();
};
