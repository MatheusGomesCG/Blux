import Botao from "../ui/Button";
import CampoTexto from "../ui/Input";
import CampoSelecao from "../ui/Select";

interface FiltrosProps {
  busca: string;
  status: string;
  ordenarPor: string;
  direcaoOrdenacao: string;
  aoAlterarBusca: (value: string) => void;
  aoAlterarStatus: (value: string) => void;
  aoAlterarOrdenacao: (value: string) => void;
  aoAlterarDirecao: (value: string) => void;
  aoAplicar: () => void;
  aoLimpar: () => void;
}

export default function FiltrosEquipamentos({
  busca,
  status,
  ordenarPor,
  direcaoOrdenacao,
  aoAlterarBusca,
  aoAlterarStatus,
  aoAlterarOrdenacao,
  aoAlterarDirecao,
  aoAplicar,
  aoLimpar
}: FiltrosProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-grid">
        <CampoTexto
          label="Busca"
          placeholder="Filtrar por nome, tipo ou serie..."
          value={busca}
          onChange={(e) => aoAlterarBusca(e.target.value)}
        />
        <CampoSelecao label="Status" value={status} onChange={(e) => aoAlterarStatus(e.target.value)}>
          <option value="">Todos</option>
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
          <option value="Manutencao">Manutencao</option>
        </CampoSelecao>
        <CampoSelecao label="Ordenar por" value={ordenarPor} onChange={(e) => aoAlterarOrdenacao(e.target.value)}>
          <option value="nome">Nome</option>
          <option value="tipo">Tipo</option>
          <option value="numeroSerie">Numero de serie</option>
          <option value="dataAquisicao">Data de aquisicao</option>
          <option value="status">Status</option>
        </CampoSelecao>
        <CampoSelecao label="Direcao" value={direcaoOrdenacao} onChange={(e) => aoAlterarDirecao(e.target.value)}>
          <option value="asc">Crescente</option>
          <option value="desc">Decrescente</option>
        </CampoSelecao>
      </div>
      <div className="toolbar-actions">
        <Botao type="button" variant="ghost" onClick={aoLimpar}>
          Limpar
        </Botao>
        <Botao type="button" variant="secondary" onClick={aoAplicar}>
          Aplicar
        </Botao>
      </div>
    </div>
  );
}
