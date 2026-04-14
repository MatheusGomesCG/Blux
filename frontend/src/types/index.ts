export type StatusEquipamento = "Ativo" | "Inativo" | "Manutencao";

export interface Equipamento {
  id: number;
  nome: string;
  tipo: string;
  numeroSerie: string;
  dataAquisicao: string;
  status: StatusEquipamento;
}

export interface ListaPaginada<T> {
  pagina: number;
  tamanhoPagina: number;
  totalItens: number;
  totalPaginas: number;
  itens: T[];
}

export interface LoginResposta {
  token: string;
  expiraEm: string;
  email: string;
}
