import { useEffect, useState } from "react";
import { api } from "../api";
import Button from "../components/Button";
import Topbar from "../components/Topbar";
import { Equipamento } from "../types";

export default function ReportsPage() {
  const [items, setItems] = useState<Equipamento[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.listarEquipamentos()
      .then((result) => setItems(result))
      .catch((err) => setError((err as Error).message));
  }, []);

  const download = async () => {
    setError(null);
    try {
      const blob = await api.baixarRelatorio();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "relatorio-equipamentos.csv";
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="app-shell">
      <Topbar />
      <main className="container">
        <div className="page-header">
          <div>
            <h2>Relatorio de Equipamentos</h2>
            <p className="subtitle">Baixe em CSV</p>
          </div>
          <div className="actions-row">
            <Button onClick={download}>Exportar CSV</Button>
          </div>
        </div>

        {error ? <div className="alert error">{error}</div> : null}

        <div className="card table-card">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Tipo</th>
                <th>Nº Serie</th>
                <th>Aquisicao</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="strong">{item.nome}</td>
                  <td>{item.tipo}</td>
                  <td>{item.numeroSerie}</td>
                  <td>{new Date(item.dataAquisicao).toLocaleDateString("pt-BR")}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer">Total: {items.length} equipamento(s)</div>
        </div>
      </main>
    </div>
  );
}
