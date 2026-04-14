import { useEffect, useState } from "react";
import { apiEquipamentos, apiRelatorios } from "../../api";
import Botao from "../../components/ui/Button";
import { Equipamento } from "../../types";

export default function PaginaRelatorios() {
  const [itens, setItens] = useState<Equipamento[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiEquipamentos.listarEquipamentos()
      .then((result) => setItens(result))
      .catch((err) => setError((err as Error).message));
  }, []);

  const baixarRelatorio = async () => {
    setError(null);
    try {
      const blob = await apiRelatorios.baixarRelatorioCsv();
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
    <main className="container">
        <div className="page-header">
          <div>
            <h2>Relatorio de Equipamentos</h2>
            <p className="subtitle">Baixe em CSV</p>
          </div>
          <div className="actions-row">
            <Botao onClick={baixarRelatorio}>Exportar CSV</Botao>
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
              {itens.map((item) => (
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
          <div className="table-footer">Total: {itens.length} equipamento(s)</div>
        </div>
    </main>
  );
}
