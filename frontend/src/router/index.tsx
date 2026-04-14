import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import RotaProtegida from "./RotaProtegida";
import LayoutAplicacao from "../components/layout/LayoutAplicacao";
import PaginaLogin from "../pages/autenticacao/PaginaLogin";
import PaginaRecuperarSenha from "../pages/autenticacao/PaginaRecuperarSenha";
import PaginaEquipamentos from "../pages/equipamentos/PaginaEquipamentos";
import PaginaRelatorios from "../pages/relatorios/PaginaRelatorios";

export default function RotasAplicacao() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/equipamentos" replace />} />
        <Route path="/login" element={<PaginaLogin />} />
        <Route path="/recuperar-senha" element={<PaginaRecuperarSenha />} />
        <Route
          path="/equipamentos"
          element={
            <RotaProtegida>
              <LayoutAplicacao>
                <PaginaEquipamentos />
              </LayoutAplicacao>
            </RotaProtegida>
          }
        />
        <Route
          path="/relatorios"
          element={
            <RotaProtegida>
              <LayoutAplicacao>
                <PaginaRelatorios />
              </LayoutAplicacao>
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
