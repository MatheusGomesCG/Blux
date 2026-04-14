import { NavLink, useNavigate } from "react-router-dom";
import { useAutenticacao } from "../../hooks/useAutenticacao";

export default function BarraNavegacao() {
  const navigate = useNavigate();
  const { logout } = useAutenticacao();

  const aoFazerLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-icon">E</span>
        <strong>EquipManager</strong>
      </div>
      <nav className="nav">
        <NavLink to="/equipamentos">Equipamentos</NavLink>
        <NavLink to="/relatorios">Relatorios</NavLink>
      </nav>
      <button className="btn btn-ghost topbar-logout" onClick={aoFazerLogout}>Sair</button>
    </header>
  );
}
