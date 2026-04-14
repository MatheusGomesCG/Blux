import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import PaginaEquipamentos from "./PaginaEquipamentos";
import { ListaPaginada } from "../../types";

const mockedList = vi.fn();
const mockedCreate = vi.fn();

vi.mock("../../hooks/useEquipamentos", () => ({
  useListaEquipamentos: (filtro: unknown) => {
    mockedList(filtro);
    return {
      data: {
        pagina: 1,
        tamanhoPagina: 8,
        totalItens: 0,
        totalPaginas: 1,
        itens: []
      } satisfies ListaPaginada<never>,
      isLoading: false
    };
  },
  useMutacoesEquipamentos: () => ({
    criar: { isPending: false, mutateAsync: mockedCreate },
    atualizar: { isPending: false, mutateAsync: vi.fn() },
    remover: { isPending: false, mutateAsync: vi.fn() }
  }),
  mapearPayloadEquipamento: (payload: unknown) => payload
}));

describe("PaginaEquipamentos", () =>
{
  beforeEach(() =>
  {
    mockedList.mockReset();
    mockedCreate.mockReset();
  });

  it("deve abrir modal ao clicar em novo equipamento", async () =>
  {
    render(
      <MemoryRouter>
        <PaginaEquipamentos />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByRole("button", { name: "+ Novo Equipamento" }));

    await waitFor(() =>
    {
      expect(screen.getByText("Novo Equipamento")).toBeInTheDocument();
    });
  });
});
