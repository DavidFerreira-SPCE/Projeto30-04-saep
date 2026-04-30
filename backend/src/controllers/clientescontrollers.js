const db = require("../config/db");

exports.listarPorCPF = async (req, res) => {
  const { cpf } = req.params; // Pegamos o CPF da URL

  try {
    const { rows } = await db.query("SELECT * FROM clientes WHERE cpf = $1", [
      cpf, // Aqui deve ser 'cpf' e não 'id'
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ erro: "Cliente não encontrado" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("ERRO NO LISTAR POR CPF:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const { rows } = await db.query("SELECT * FROM clientes ORDER BY nome");
    res.json(rows);
  } catch (err) {
    // Isso aqui vai mostrar no seu terminal PRETO o motivo real do erro 500
    console.error("ERRO AO LISTAR TODOS:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.criar = async (req, res) => {
  const { cpf, nome, telefone, email_contato } = req.body;
  try {
    const query =
      "INSERT INTO clientes (cpf, nome, telefone, email_contato) VALUES ($1, $2, $3, $4) RETURNING *";
    const { rows } = await db.query(query, [
      cpf,
      nome,
      telefone,
      email_contato,
    ]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("ERRO NO BANCO AO CRIAR CLIENTE:", error);
    res.status(500).json({ error: error.message });
  }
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
