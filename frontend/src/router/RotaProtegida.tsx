import { Navigate } from "react-router-dom";
import { useAutenticacao } from "../hooks/useAutenticacao";

export default function RotaProtegida({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAutenticacao();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
