import { useMemo, useState } from "react";
import Botao from "../../components/ui/Button";
import Paginacao from "../../components/ui/Pagination";
import FiltrosEquipamentos from "../../components/equipamentos/FiltrosEquipamentos";
import TabelaEquipamentos from "../../components/equipamentos/TabelaEquipamentos";
import ModalFormularioEquipamento from "../../components/equipamentos/ModalFormularioEquipamento";
import ModalExcluirEquipamento from "../../components/equipamentos/ModalExcluirEquipamento";
import { mapearPayloadEquipamento, useListaEquipamentos, useMutacoesEquipamentos } from "../../hooks/useEquipamentos";
import { Equipamento } from "../../types";
import { EquipamentoFiltro } from "../../types/equipamento";
import { DadosFormularioEquipamento } from "../../schemas/equipamentoSchema";

export default function PaginaEquipamentos() {
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [ordenarPor, setOrdenarPor] = useState("nome");
  const [direcaoOrdenacao, setDirecaoOrdenacao] = useState("asc");
  const [buscaAplicada, setBuscaAplicada] = useState("");
  const [statusAplicado, setStatusAplicado] = useState("");
  const [ordenacaoAplicada, setOrdenacaoAplicada] = useState("nome");
  const [direcaoAplicada, setDirecaoAplicada] = useState("asc");
  const [pagina, setPagina] = useState(1);
  const [modalFormularioAberto, setModalFormularioAberto] = useState(false);
  const [equipamentoEmEdicao, setEquipamentoEmEdicao] = useState<Equipamento | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [idExclusao, setIdExclusao] = useState<number | null>(null);

  const filtro = useMemo<EquipamentoFiltro>(() => ({
    pagina,
    tamanhoPagina: 8,
    termoBusca: buscaAplicada,
    status: statusAplicado,
    ordenarPor: ordenacaoAplicada,
    direcao: direcaoAplicada
  }), [pagina, buscaAplicada, statusAplicado, ordenacaoAplicada, direcaoAplicada]);

  const { data, isLoading } = useListaEquipamentos(filtro);
  const { criar, atualizar, remover } = useMutacoesEquipamentos();

  const aplicarFiltros = () => {
    setBuscaAplicada(busca.trim());
    setStatusAplicado(filtroStatus);
    setOrdenacaoAplicada(ordenarPor);
    setDirecaoAplicada(direcaoOrdenacao);
    setPagina(1);
  };

  const aoBuscar = (event: React.FormEvent) => {
    event.preventDefault();
    aplicarFiltros();
  };

  const limparFiltros = () => {
    setBusca("");
    setFiltroStatus("");
    setOrdenarPor("nome");
    setDirecaoOrdenacao("asc");
    setBuscaAplicada("");
    setStatusAplicado("");
    setOrdenacaoAplicada("nome");
    setDirecaoAplicada("asc");
    setPagina(1);
  };

  const aoConfirmarExclusao = async () => {
    if (!idExclusao) return;
    try {
      await remover.mutateAsync(idExclusao);
      setIdExclusao(null);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const abrirCriacao = () => {
    setEquipamentoEmEdicao(null);
    setModalFormularioAberto(true);
  };

  const abrirEdicao = (item: Equipamento) => {
    setEquipamentoEmEdicao(item);
    setModalFormularioAberto(true);
  };

  const aoSalvarFormulario = async (payload: DadosFormularioEquipamento) => {
    setError(null);
    try {
      if (equipamentoEmEdicao) {
        await atualizar.mutateAsync({
          id: equipamentoEmEdicao.id,
          payload: mapearPayloadEquipamento(payload)
        });
      } else {
        await criar.mutateAsync(mapearPayloadEquipamento(payload));
      }
      setModalFormularioAberto(false);
      setEquipamentoEmEdicao(null);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
      <main className="container">
        <div className="page-header">
          <div>
            <h2>Equipamentos</h2>
            <p className="subtitle">Gestao centralizada dos ativos</p>
          </div>
          <Botao onClick={abrirCriacao}>+ Novo Equipamento</Botao>
        </div>

        <form onSubmit={aoBuscar}>
          <FiltrosEquipamentos
            busca={busca}
            status={filtroStatus}
            ordenarPor={ordenarPor}
            direcaoOrdenacao={direcaoOrdenacao}
            aoAlterarBusca={setBusca}
            aoAlterarStatus={setFiltroStatus}
            aoAlterarOrdenacao={setOrdenarPor}
            aoAlterarDirecao={setDirecaoOrdenacao}
            aoAplicar={aplicarFiltros}
            aoLimpar={limparFiltros}
          />
        </form>

        {error ? <div className="alert error">{error}</div> : null}

        <div className="card table-card">
          {isLoading ? <div className="loading">Carregando...</div> : null}
          <TabelaEquipamentos
            itens={data?.itens ?? []}
            aoEditar={abrirEdicao}
            aoExcluir={setIdExclusao}
          />
          <Paginacao page={data?.pagina ?? 1} totalPages={data?.totalPaginas ?? 1} onChange={setPagina} />
        </div>
        <ModalFormularioEquipamento
          open={modalFormularioAberto}
          title={equipamentoEmEdicao ? "Editar Equipamento" : "Novo Equipamento"}
          initialData={equipamentoEmEdicao ?? undefined}
          loading={criar.isPending || atualizar.isPending}
          onClose={() => {
            setModalFormularioAberto(false);
            setEquipamentoEmEdicao(null);
          }}
          onSubmit={aoSalvarFormulario}
        />
        <ModalExcluirEquipamento
          open={idExclusao !== null}
          onClose={() => setIdExclusao(null)}
          onConfirm={aoConfirmarExclusao}
          loading={remover.isPending}
        />
      </main>
  );
}
