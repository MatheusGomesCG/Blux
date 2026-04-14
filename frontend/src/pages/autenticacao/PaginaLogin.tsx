import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAutenticacao } from "../../hooks/useAutenticacao";
import Botao from "../../components/ui/Button";
import CampoTexto from "../../components/ui/Input";

export default function PaginaLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAutenticacao();

  const aoFazerLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, senha);
      navigate("/equipamentos");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">E</div>
        <h1>EquipManager</h1>
        <p>Gestao de Equipamentos</p>

        <form onSubmit={aoFazerLogin} className="auth-form">
          <CampoTexto
            label="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
          <CampoTexto
            label="Senha"
            placeholder="••••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            type="password"
            required
          />
          {error ? <div className="alert error">{error}</div> : null}
          <Botao type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </Botao>
        </form>

        <button className="auth-link" type="button" onClick={() => navigate("/recuperar-senha")}>
          Recuperar senha (mock)
        </button>
      </div>
    </div>
  );
}
