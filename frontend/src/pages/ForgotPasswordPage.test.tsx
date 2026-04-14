import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ForgotPasswordPage from "./ForgotPasswordPage";

const mockedNavigate = vi.fn();

vi.mock("../api", () => ({
  api: {
    esqueciSenha: vi.fn(),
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

describe("ForgotPasswordPage", () => {
  beforeEach(() => {
    mockedNavigate.mockReset();
  });

  it("deve preencher o token quando ele for gerado", async () => {
    const { api } = await import("../api");
    vi.mocked(api.esqueciSenha).mockResolvedValueOnce({
      token: "token-mockado",
      mensagem: "Token gerado com sucesso."
    });

    render(
      <MemoryRouter>
        <ForgotPasswordPage />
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
