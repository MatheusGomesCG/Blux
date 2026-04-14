import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiEquipamentos } from "../api";
import { Equipamento } from "../types";
import { EquipamentoFiltro } from "../types/equipamento";

export function useListaEquipamentos(filtro: EquipamentoFiltro) {
  return useQuery({
    queryKey: ["equipamentos", filtro],
    queryFn: () => apiEquipamentos.buscarEquipamentos(filtro)
  });
}

export function useMutacoesEquipamentos() {
  const clienteConsulta = useQueryClient();

  const criar = useMutation({
    mutationFn: (payload: unknown) => apiEquipamentos.cadastrarEquipamento(payload),
    onSuccess: () => clienteConsulta.invalidateQueries({ queryKey: ["equipamentos"] })
  });

  const atualizar = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: unknown }) =>
      apiEquipamentos.atualizarEquipamento(id, payload),
    onSuccess: () => clienteConsulta.invalidateQueries({ queryKey: ["equipamentos"] })
  });

  const remover = useMutation({
    mutationFn: (id: number) => apiEquipamentos.removerEquipamento(id),
    onSuccess: () => clienteConsulta.invalidateQueries({ queryKey: ["equipamentos"] })
  });

  return {
    criar,
    atualizar,
    remover
  };
}

export function mapearPayloadEquipamento(equipamento: Partial<Equipamento>) {
  return {
    nome: equipamento.nome,
    tipo: equipamento.tipo,
    numeroSerie: equipamento.numeroSerie,
    dataAquisicao: equipamento.dataAquisicao,
    status: equipamento.status
  };
}
