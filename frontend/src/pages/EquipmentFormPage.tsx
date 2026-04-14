import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";
import Topbar from "../components/Topbar";
import { Equipamento, StatusEquipamento } from "../types";

const statusOptions: { value: StatusEquipamento; label: string }[] = [
  { value: "Ativo", label: "Ativo" },
  { value: "Manutencao", label: "Manutencao" },
  { value: "Inativo", label: "Inativo" }
];

function toInputDate(value: string) {
  const date = new Date(value);
  return date.toISOString().slice(0, 10);
}

export default function EquipmentFormPage({ mode }: { mode: "create" | "edit" }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState<Partial<Equipamento>>({
    status: "Ativo"
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && id) {
      api.obterEquipamento(Number(id)).then((result) => {
        setData(result as Equipamento);
      }).catch((err) => setError((err as Error).message));
    }
  }, [mode, id]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload = {
        nome: data.nome,
        tipo: data.tipo,
        numeroSerie: data.numeroSerie,
        dataAquisicao: data.dataAquisicao,
        status: data.status
      };
      if (mode === "create") {
        await api.cadastrarEquipamento(payload);
      } else {
        await api.atualizarEquipamento(Number(id), payload);
      }
      navigate("/equipamentos");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <Topbar />
      <main className="container form-container">
        <h2>{mode === "create" ? "Novo Equipamento" : "Editar Equipamento"}</h2>
        <form className="card form-card" onSubmit={handleSubmit}>
          <Input
            label="Nome"
            value={data.nome ?? ""}
            onChange={(e) => setData({ ...data, nome: e.target.value })}
            required
          />
          <Input
            label="Tipo"
            value={data.tipo ?? ""}
            onChange={(e) => setData({ ...data, tipo: e.target.value })}
            required
          />
          <Input
            label="Numero de Serie"
            value={data.numeroSerie ?? ""}
            onChange={(e) => setData({ ...data, numeroSerie: e.target.value })}
            required
          />
          <Input
            label="Data de Aquisicao"
            type="date"
            value={data.dataAquisicao ? toInputDate(data.dataAquisicao) : ""}
            onChange={(e) => setData({ ...data, dataAquisicao: e.target.value })}
            required
          />
          <Select
            label="Status"
            value={data.status ?? "Ativo"}
            onChange={(e) => setData({ ...data, status: e.target.value as StatusEquipamento })}
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </Select>
          {error ? <div className="alert error">{error}</div> : null}
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate("/equipamentos")}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Salvando..." : "Salvar"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
