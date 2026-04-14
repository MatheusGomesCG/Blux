import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EquipmentsPage from "./EquipmentsPage";
import { ListaPaginada } from "../types";

const mockedNavigate = vi.fn();

vi.mock("../api", () => ({
  api: {
    buscarEquipamentos: vi.fn(),
    removerEquipamento: vi.fn()
  },
  setToken: vi.fn()
}));

vi.mock("react-router-dom", async () =>
{
  const atual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...atual,
    useNavigate: () => mockedNavigate
  };
});

describe("EquipmentsPage", () =>
{
  beforeEach(async () =>
  {
    mockedNavigate.mockReset();
    const { api } = await import("../api");
    vi.mocked(api.buscarEquipamentos).mockResolvedValue({
      pagina: 1,
      tamanhoPagina: 8,
      totalItens: 0,
      totalPaginas: 1,
      itens: []
    } satisfies ListaPaginada<never>);
  });

  it("deve enviar filtros e ordenacao ao buscar equipamentos", async () =>
  {
    const { api } = await import("../api");

    render(
      <MemoryRouter>
        <EquipmentsPage />
      </MemoryRouter>
    );

    await waitFor(() =>
    {
      expect(api.buscarEquipamentos).toHaveBeenCalledTimes(1);
    });

    await userEvent.type(screen.getByLabelText("Busca"), "Furadeira");
    await userEvent.selectOptions(screen.getByLabelText("Status"), "Ativo");
    await userEvent.selectOptions(screen.getByLabelText("Ordenar por"), "dataAquisicao");
    await userEvent.selectOptions(screen.getByLabelText("Direcao"), "desc");
    await userEvent.click(screen.getByRole("button", { name: "Aplicar" }));

    await waitFor(() =>
    {
      expect(api.buscarEquipamentos).toHaveBeenCalledTimes(2);
    });

    const params = vi.mocked(api.buscarEquipamentos).mock.calls[1][0];

    expect(params.get("termoBusca")).toBe("Furadeira");
    expect(params.get("status")).toBe("Ativo");
    expect(params.get("ordenarPor")).toBe("dataAquisicao");
    expect(params.get("direcao")).toBe("desc");
  });
});
