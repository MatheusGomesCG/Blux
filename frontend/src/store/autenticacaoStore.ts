import { create } from "zustand";
import { persist } from "zustand/middleware";

interface EstadoAutenticacao {
  token: string | null;
  email: string | null;
  definirSessao: (token: string, email: string) => void;
  limparSessao: () => void;
}

export const useAutenticacaoStore = create<EstadoAutenticacao>()(
  persist(
    (set) => ({
      token: null,
      email: null,
      definirSessao: (token, email) => set({ token, email }),
      limparSessao: () => set({ token: null, email: null })
    }),
    {
      name: "gestaoequipamentos_auth"
    }
  )
);

export function obterTokenAutenticacao() {
  return useAutenticacaoStore.getState().token;
}
