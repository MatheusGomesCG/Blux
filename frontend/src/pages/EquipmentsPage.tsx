import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Input from "../components/Input";
import Modal from "../components/Modal";
import Pagination from "../components/Pagination";
import Select from "../components/Select";
import Topbar from "../components/Topbar";
import { Equipamento, ListaPaginada } from "../types";

function statusTone(status: string) {
  if (status === "Inativo") return "red";
  if (status === "Manutencao") return "orange";
  return "green";
}

function formatarStatus(status: string) {
  return status === "Manutencao" ? "Manutencao" : status;
}

export default function EquipmentsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("nome");
  const [sortDirection, setSortDirection] = useState("asc");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedStatusFilter, setAppliedStatusFilter] = useState("");
  const [appliedSortBy, setAppliedSortBy] = useState("nome");
  const [appliedSortDirection, setAppliedSortDirection] = useState("asc");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ListaPaginada<Equipamento> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        pagina: String(page),
        tamanhoPagina: "8",
        termoBusca: appliedSearch,
        status: appliedStatusFilter,
        ordenarPor: appliedSortBy,
        direcao: appliedSortDirection
      });
      const result = await api.buscarEquipamentos(params);
      setData(result);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, appliedSearch, appliedStatusFilter, appliedSortBy, appliedSortDirection]);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setAppliedSearch(search.trim());
    setAppliedStatusFilter(statusFilter);
    setAppliedSortBy(sortBy);
    setAppliedSortDirection(sortDirection);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setSortBy("nome");
    setSortDirection("asc");
    setAppliedSearch("");
    setAppliedStatusFilter("");
    setAppliedSortBy("nome");
    setAppliedSortDirection("asc");
    setPage(1);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await api.removerEquipamento(deleteId);
      setDeleteId(null);
      loadData();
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
            <h2>Equipamentos</h2>
            <p className="subtitle">Gestao centralizada dos ativos</p>
          </div>
          <Button onClick={() => navigate("/equipamentos/novo")}>+ Novo Equipamento</Button>
        </div>

        <form className="toolbar" onSubmit={handleSearch}>
          <div className="toolbar-grid">
            <Input
              label="Busca"
              placeholder="Filtrar por nome, tipo ou serie..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Todos</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Manutencao">Manutencao</option>
            </Select>
            <Select
              label="Ordenar por"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="nome">Nome</option>
              <option value="tipo">Tipo</option>
              <option value="numeroSerie">Numero de serie</option>
              <option value="dataAquisicao">Data de aquisicao</option>
              <option value="status">Status</option>
            </Select>
            <Select
              label="Direcao"
              value={sortDirection}
              onChange={(e) => setSortDirection(e.target.value)}
            >
              <option value="asc">Crescente</option>
              <option value="desc">Decrescente</option>
            </Select>
          </div>
          <div className="toolbar-actions">
            <Button type="button" variant="ghost" onClick={handleClearFilters}>Limpar</Button>
            <Button type="submit" variant="secondary">Aplicar</Button>
          </div>
        </form>

        {error ? <div className="alert error">{error}</div> : null}

        <div className="card table-card">
          {loading ? <div className="loading">Carregando...</div> : null}
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Tipo</th>
                <th>Nº Serie</th>
                <th>Aquisicao</th>
                <th>Status</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {data?.itens.map((item) => (
                <tr key={item.id}>
                  <td className="strong">{item.nome}</td>
                  <td>{item.tipo}</td>
                  <td>{item.numeroSerie}</td>
                  <td>{new Date(item.dataAquisicao).toLocaleDateString("pt-BR")}</td>
                  <td>
                    <Badge tone={statusTone(item.status)}>{formatarStatus(item.status)}</Badge>
                  </td>
                  <td className="actions">
                    <button className="icon-button" onClick={() => navigate(`/equipamentos/${item.id}`)}>Editar</button>
                    <button className="icon-button" onClick={() => setDeleteId(item.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
              {data?.itens.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty">Nenhum equipamento encontrado.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
          <Pagination page={data?.pagina ?? 1} totalPages={data?.totalPaginas ?? 1} onChange={setPage} />
        </div>
      </main>

      <Modal
        open={deleteId !== null}
        title="Confirmar exclusao"
        description="Tem certeza que deseja excluir este equipamento? Esta acao nao pode ser desfeita."
        onClose={() => setDeleteId(null)}
        actions={
          <Button variant="danger" onClick={handleDelete}>
            Excluir
          </Button>
        }
      />
    </div>
  );
}
