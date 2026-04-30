import { useEffect, useState } from "react";
import api from "../services/api";

function Clientes() {
  const [clientes, setClientes] = useState([]);

  // Esta função roda assim que a página abre
  useEffect(() => {
    api
      .get("/clientes")
      .then((response) => setClientes(response.data))
      .catch((err) => console.error("Erro ao buscar clientes", err));
  }, []);

  return (
    <div>
      <h1>Lista de Clientes</h1>
      <ul>
        {clientes.map((cliente) => (
          <li key={cliente.cpf}>
            {cliente.nome} - {cliente.telefone}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Clientes;
