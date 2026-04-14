import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiAutenticacao } from "../../api";
import Botao from "../../components/ui/Button";
import CampoTexto from "../../components/ui/Input";

export default function PaginaRecuperarSenha() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingToken, setLoadingToken] = useState(false);
  const [loadingReset, setLoadingReset] = useState(false);

  const aoGerarToken = async () => {
    setError(null);
    setMessage(null);
    setLoadingToken(true);

    try {
      const result = await apiAutenticacao.esqueciSenha(email);
      setToken(result.token);
      setMessage("Token gerado com sucesso. Use o token abaixo para redefinir sua senha.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoadingToken(false);
    }
  };

  const aoRedefinirSenha = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoadingReset(true);

    try {
      const result = await apiAutenticacao.redefinirSenha(email, token, novaSenha);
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

        <form onSubmit={aoRedefinirSenha} className="auth-form">
          <CampoTexto
            label="E-mail"
            placeholder="email@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
          <Botao type="button" variant="secondary" onClick={aoGerarToken} disabled={loadingToken || !email}>
            {loadingToken ? "Gerando..." : "Gerar token"}
          </Botao>
          <CampoTexto
            label="Token"
            placeholder="token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
          />
          <CampoTexto
            label="Nova senha"
            placeholder="nova senha"
            type="password"
            value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)}
            required
          />
          {error ? <div className="alert error">{error}</div> : null}
          {message ? <div className="alert info">{message}</div> : null}
          <Botao type="submit" disabled={loadingReset}>
            {loadingReset ? "Redefinindo..." : "Redefinir senha"}
          </Botao>
        </form>

        <button className="auth-link" type="button" onClick={() => navigate("/login")}>
          Voltar para o login
        </button>
      </div>
    </div>
  );
}
