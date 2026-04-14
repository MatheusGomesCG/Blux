import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import Button from "../components/Button";
import Input from "../components/Input";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingToken, setLoadingToken] = useState(false);
  const [loadingReset, setLoadingReset] = useState(false);

  const handleGenerateToken = async () => {
    setError(null);
    setMessage(null);
    setLoadingToken(true);

    try {
      const result = await api.esqueciSenha(email);
      setToken(result.token);
      setMessage("Token gerado com sucesso. Use o token abaixo para redefinir sua senha.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoadingToken(false);
    }
  };

  const handleReset = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoadingReset(true);

    try {
      const result = await api.redefinirSenha(email, token, newPassword);
      setMessage(result.mensagem);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoadingReset(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">E</div>
        <h1>Recuperar senha</h1>
        <p>Fluxo mockado para geracao de token e redefinicao.</p>

        <form onSubmit={handleReset} className="auth-form">
          <Input
            label="E-mail"
            placeholder="email@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
          <Button type="button" variant="secondary" onClick={handleGenerateToken} disabled={loadingToken || !email}>
            {loadingToken ? "Gerando..." : "Gerar token"}
          </Button>
          <Input
            label="Token"
            placeholder="token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
          />
          <Input
            label="Nova senha"
            placeholder="nova senha"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          {error ? <div className="alert error">{error}</div> : null}
          {message ? <div className="alert info">{message}</div> : null}
          <Button type="submit" disabled={loadingReset}>
            {loadingReset ? "Redefinindo..." : "Redefinir senha"}
          </Button>
        </form>

        <button className="auth-link" type="button" onClick={() => navigate("/login")}>
          Voltar para o login
        </button>
      </div>
    </div>
  );
}
