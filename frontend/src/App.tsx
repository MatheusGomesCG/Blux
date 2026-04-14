import { Navigate, Route, Routes } from "react-router-dom";
import { getToken } from "./api";
import EquipmentsPage from "./pages/EquipmentsPage";
import EquipmentFormPage from "./pages/EquipmentFormPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import LoginPage from "./pages/LoginPage";
import ReportsPage from "./pages/ReportsPage";

function RequireAuth({ children }: { children: JSX.Element }) {
  const token = getToken();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/equipamentos" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/recuperar-senha" element={<ForgotPasswordPage />} />
      <Route
        path="/equipamentos"
        element={
          <RequireAuth>
            <EquipmentsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/equipamentos/novo"
        element={
          <RequireAuth>
            <EquipmentFormPage mode="create" />
          </RequireAuth>
        }
      />
      <Route
        path="/equipamentos/:id"
        element={
          <RequireAuth>
            <EquipmentFormPage mode="edit" />
          </RequireAuth>
        }
      />
      <Route
        path="/relatorios"
        element={
          <RequireAuth>
            <ReportsPage />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
