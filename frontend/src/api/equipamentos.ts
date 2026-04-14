import clienteApi from "./cliente";
import { Equipamento, ListaPaginada } from "../types";
import { EquipamentoFiltro } from "../types/equipamento";

export async function buscarEquipamentos(filtro: EquipamentoFiltro): Promise<ListaPaginada<Equipamento>> {
  const params = new URLSearchParams({
    pagina: String(filtro.pagina),
    tamanhoPagina: String(filtro.tamanhoPagina),
    termoBusca: filtro.termoBusca ?? "",
    status: filtro.status ?? "",
    ordenarPor: filtro.ordenarPor ?? "",
    direcao: filtro.direcao ?? ""
  });

  const response = await clienteApi.get<ListaPaginada<Equipamento>>(`/api/equipamentos?${params.toString()}`);
  return response.data;
}

export async function listarEquipamentos(): Promise<Equipamento[]> {
  const response = await clienteApi.get<Equipamento[]>("/api/equipamentos/lista");
  return response.data;
}

export async function obterEquipamento(id: number): Promise<Equipamento> {
  const response = await clienteApi.get<Equipamento>(`/api/equipamentos/${id}`);
  return response.data;
}

export async function cadastrarEquipamento(payload: unknown): Promise<Equipamento> {
  const response = await clienteApi.post<Equipamento>("/api/equipamentos", payload);
  return response.data;
}

export async function atualizarEquipamento(id: number, payload: unknown): Promise<Equipamento> {
  const response = await clienteApi.put<Equipamento>(`/api/equipamentos/${id}`, payload);
  return response.data;
}

export async function removerEquipamento(id: number): Promise<void> {
  await clienteApi.delete(`/api/equipamentos/${id}`);
}
