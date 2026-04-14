import { z } from "zod";

export const equipamentoSchema = z.object({
  nome: z.string().min(1, "Nome obrigatorio."),
  tipo: z.string().min(1, "Tipo obrigatorio."),
  numeroSerie: z.string().min(1, "Numero de serie obrigatorio."),
  dataAquisicao: z.string().min(1, "Data de aquisicao obrigatoria."),
  status: z.enum(["Ativo", "Inativo", "Manutencao"])
});

export type DadosFormularioEquipamento = z.infer<typeof equipamentoSchema>;
