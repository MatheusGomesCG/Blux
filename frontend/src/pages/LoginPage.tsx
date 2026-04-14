import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, setToken } from "../api";
import Button from "../components/Button";
import Input from "../components/Input";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await api.login(email, password);
      setToken(result.token);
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

        <form onSubmit={handleLogin} className="auth-form">
          <Input
            label="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
          <Input
            label="Senha"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
          />
          {error ? <div className="alert error">{error}</div> : null}
          <Button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <button className="auth-link" type="button" onClick={() => navigate("/recuperar-senha")}>
          Recuperar senha (mock)
        </button>
      </div>
    </div>
  );
}
