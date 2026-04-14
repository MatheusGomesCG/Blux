import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import PaginaRecuperarSenha from "./PaginaRecuperarSenha";

const mockedNavigate = vi.hoisted(() => vi.fn());
const mockedEsqueciSenha = vi.hoisted(() => vi.fn());

vi.mock("../../api", () => ({
  apiAutenticacao: {
    esqueciSenha: mockedEsqueciSenha,
    redefinirSenha: vi.fn()
  }
}));

vi.mock("react-router-dom", async () => {
  const atual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...atual,
    useNavigate: () => mockedNavigate
  };
});

describe("PaginaRecuperarSenha", () => {
  beforeEach(() => {
    mockedNavigate.mockReset();
  });

  it("deve preencher o token quando ele for gerado", async () => {
    mockedEsqueciSenha.mockResolvedValueOnce({
      token: "token-mockado",
      mensagem: "Token gerado com sucesso."
    });

    render(
      <MemoryRouter>
        <PaginaRecuperarSenha />
      </MemoryRouter>
    );

    await userEvent.type(screen.getByPlaceholderText("email@empresa.com"), "admin@equipmanager.com");
    await userEvent.click(screen.getByRole("button", { name: "Gerar token" }));

    await waitFor(() => {
      expect(screen.getByDisplayValue("token-mockado")).toBeInTheDocument();
      expect(screen.getByText("Token gerado com sucesso. Use o token abaixo para redefinir sua senha.")).toBeInTheDocument();
    });
  });
});
