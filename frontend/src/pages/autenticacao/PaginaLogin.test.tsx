import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import PaginaLogin from "./PaginaLogin";

const mockedNavigate = vi.fn();
const mockedLogin = vi.fn();

vi.mock("../../hooks/useAutenticacao", () => ({
  useAutenticacao: () => ({
    login: mockedLogin
  })
}));

vi.mock("react-router-dom", async () =>
{
  const atual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...atual,
    useNavigate: () => mockedNavigate
  };
});

describe("PaginaLogin", () =>
{
  beforeEach(() =>
  {
    mockedNavigate.mockReset();
    mockedLogin.mockReset();
  });

  it("deve exibir mensagem de erro quando o login falhar", async () =>
  {
    mockedLogin.mockRejectedValueOnce(new Error("Credenciais invalidas."));

    render(
      <MemoryRouter>
        <PaginaLogin />
      </MemoryRouter>
    );

    await userEvent.type(screen.getByPlaceholderText("seu@email.com"), "admin@equipmanager.com");
    await userEvent.type(screen.getByPlaceholderText("••••••••"), "senha-invalida");
    await userEvent.click(screen.getByRole("button", { name: "Entrar" }));

    await waitFor(() =>
    {
      expect(screen.getByText("Credenciais invalidas.")).toBeInTheDocument();
    });
  });
});
