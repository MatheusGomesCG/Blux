import React from "react";
import BarraNavegacao from "./BarraNavegacao";

export default function LayoutAplicacao({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <BarraNavegacao />
      {children}
    </div>
  );
}
