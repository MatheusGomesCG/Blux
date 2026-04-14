import { useEffect, useState } from "react";
import Botao from "../ui/Button";
import CampoTexto from "../ui/Input";
import CampoSelecao from "../ui/Select";
import { Equipamento, StatusEquipamento } from "../../types";
import { DadosFormularioEquipamento, equipamentoSchema } from "../../schemas/equipamentoSchema";

const statusOptions: { value: StatusEquipamento; label: string }[] = [
  { value: "Ativo", label: "Ativo" },
  { value: "Manutencao", label: "Manutencao" },
  { value: "Inativo", label: "Inativo" }
];

function toInputDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

interface FormularioEquipamentoProps {
  dadosIniciais?: Partial<Equipamento>;
  loading?: boolean;
  aoEnviar: (payload: DadosFormularioEquipamento) => void;
}

export default function FormularioEquipamento({ dadosIniciais, loading, aoEnviar }: FormularioEquipamentoProps) {
  const [formulario, setFormulario] = useState<DadosFormularioEquipamento>({
    nome: "",
    tipo: "",
    numeroSerie: "",
    dataAquisicao: "",
    status: "Ativo"
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!dadosIniciais) return;
    setFormulario({
      nome: dadosIniciais.nome ?? "",
      tipo: dadosIniciais.tipo ?? "",
      numeroSerie: dadosIniciais.numeroSerie ?? "",
      dataAquisicao: toInputDate(dadosIniciais.dataAquisicao),
      status: (dadosIniciais.status ?? "Ativo") as StatusEquipamento
    });
  }, [dadosIniciais]);

  const aoSubmeter = (event: React.FormEvent) => {
    event.preventDefault();
    const resultado = equipamentoSchema.safeParse(formulario);
    if (!resultado.success) {
      const campos: Record<string, string> = {};
      for (const issue of resultado.error.issues) {
        const key = issue.path[0]?.toString() ?? "form";
        campos[key] = issue.message;
      }
      setErrors(campos);
      return;
    }
    setErrors({});
    aoEnviar(resultado.data);
  };

  return (
    <form onSubmit={aoSubmeter} className="form-card">
      <CampoTexto
        label="Nome"
        value={formulario.nome}
        onChange={(e) => setFormulario({ ...formulario, nome: e.target.value })}
        error={errors.nome}
        required
      />
      <CampoTexto
        label="Tipo"
        value={formulario.tipo}
        onChange={(e) => setFormulario({ ...formulario, tipo: e.target.value })}
        error={errors.tipo}
        required
      />
      <CampoTexto
        label="Numero de Serie"
        value={formulario.numeroSerie}
        onChange={(e) => setFormulario({ ...formulario, numeroSerie: e.target.value })}
        error={errors.numeroSerie}
        required
      />
      <CampoTexto
        label="Data de Aquisicao"
        type="date"
        value={formulario.dataAquisicao}
        onChange={(e) => setFormulario({ ...formulario, dataAquisicao: e.target.value })}
        error={errors.dataAquisicao}
        required
      />
      <CampoSelecao
        label="Status"
        value={formulario.status}
        onChange={(e) => setFormulario({ ...formulario, status: e.target.value as StatusEquipamento })}
        error={errors.status}
      >
        {statusOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </CampoSelecao>
      <div className="form-actions">
        <Botao type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Salvar"}
        </Botao>
      </div>
    </form>
  );
}
