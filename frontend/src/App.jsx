import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [clientes, setClientes] = useState([]);

  // Função que busca os dados no Back-end
  const buscarClientes = async () => {
    try {
      const response = await api.get("/clientes");
      setClientes(response.data);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
      alert("Certifique-se que o Back-end está rodando!");
    }
  };

  // Roda assim que a página carrega
  useEffect(() => {
    buscarClientes();
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#2c3e50" }}>
        📋 Lista de Clientes - Oficina Master
      </h1>
      <hr />

      <table
        style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f8f9fa", textAlign: "left" }}>
            <th style={{ padding: "12px", borderBottom: "2px solid #dee2e6" }}>
              Nome
            </th>
            <th style={{ padding: "12px", borderBottom: "2px solid #dee2e6" }}>
              CPF
            </th>
            <th style={{ padding: "12px", borderBottom: "2px solid #dee2e6" }}>
              Telefone
            </th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <tr key={cliente.cpf}>
              <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                {cliente.nome}
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                {cliente.cpf}
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                {cliente.telefone}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {clientes.length === 0 && (
        <p>Nenhum cliente encontrado ou carregando...</p>
      )}
    </div>
  );
}

export default App;
