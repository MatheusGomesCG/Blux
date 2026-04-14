import BadgeStatusEquipamento from "./BadgeStatusEquipamento";
import { Equipamento } from "../../types";

interface TabelaProps {
  itens: Equipamento[];
  aoEditar: (item: Equipamento) => void;
  aoExcluir: (id: number) => void;
}

export default function TabelaEquipamentos({ itens, aoEditar, aoExcluir }: TabelaProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>Tipo</th>
          <th>Nº Serie</th>
          <th>Aquisicao</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {itens.map((item) => (
          <tr key={item.id}>
            <td className="strong">{item.nome}</td>
            <td>{item.tipo}</td>
            <td>{item.numeroSerie}</td>
            <td>{new Date(item.dataAquisicao).toLocaleDateString("pt-BR")}</td>
            <td>
              <BadgeStatusEquipamento status={item.status} />
            </td>
            <td className="actions-cell">
              <div className="actions">
                <button className="icon-button" onClick={() => aoEditar(item)}>Editar</button>
                <button className="icon-button" onClick={() => aoExcluir(item.id)}>Excluir</button>
              </div>
            </td>
          </tr>
        ))}
        {itens.length === 0 ? (
          <tr>
            <td colSpan={6} className="empty">Nenhum equipamento encontrado.</td>
          </tr>
        ) : null}
      </tbody>
    </table>
  );
}
