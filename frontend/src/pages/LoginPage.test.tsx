import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import LoginPage from "./LoginPage";

const mockedNavigate = vi.fn();

vi.mock("../api", () => ({
  api: {
    login: vi.fn(),
    esqueciSenha: vi.fn(),
    redefinirSenha: vi.fn()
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

describe("LoginPage", () =>
{
  beforeEach(() =>
  {
    mockedNavigate.mockReset();
  });

  it("deve exibir mensagem de erro quando o login falhar", async () =>
  {
    const { api } = await import("../api");
    vi.mocked(api.login).mockRejectedValueOnce(new Error("Credenciais invalidas."));

    render(
      <MemoryRouter>
        <LoginPage />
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
