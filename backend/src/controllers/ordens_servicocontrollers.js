const db = require("../config/db");

exports.listarTodos = async (req, res) => {
  const query = `
        SELECT os.id, c.nome AS cliente, v.modelo AS veiculo, f.nome AS mecanico, 
               os.descricao_problema, os.status, os.prioridade, os.valor_total
        FROM ordens_servico os
        JOIN clientes c ON os.cliente_cpf = c.cpf
        JOIN veiculos v ON os.veiculo_placa = v.placa
        JOIN funcionarios f ON os.funcionario_cpf = f.cpf
    `;
  const { rows } = await db.query(query);
  res.json(rows);
};

exports.criar = async (req, res) => {
  const {
    cliente_cpf,
    veiculo_placa,
    funcionario_cpf,
    descricao_problema,
    status,
    prioridade,
    valor_total,
  } = req.body;
  const query = `INSERT INTO ordens_servico 
        (cliente_cpf, veiculo_placa, funcionario_cpf, descricao_problema, status, prioridade, valor_total) 
        VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`;
  const { rows } = await db.query(query, [
    cliente_cpf,
    veiculo_placa,
    funcionario_cpf,
    descricao_problema,
    status,
    prioridade,
    valor_total,
  ]);
  res.status(201).json(rows[0]);
};

exports.atualizarStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const { rows } = await db.query(
    "UPDATE ordens_servico SET status = $1 WHERE id = $2 RETURNING *",
    [status, id],
  );
  res.json(rows[0]);
};
