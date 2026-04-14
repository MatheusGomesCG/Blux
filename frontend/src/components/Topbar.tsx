import { NavLink, useNavigate } from "react-router-dom";
import { setToken } from "../api";

export default function Topbar() {
  const navigate = useNavigate();

  const logout = () => {
    setToken(null);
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
      <button className="btn btn-ghost" onClick={logout}>Sair</button>
    </header>
  );
}
