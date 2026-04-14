import { useCallback } from "react";
import { apiAutenticacao } from "../api";
import { useAutenticacaoStore } from "../store/autenticacaoStore";

export function useAutenticacao() {
  const { token, email, definirSessao, limparSessao } = useAutenticacaoStore();

  const login = useCallback(async (emailUsuario: string, senha: string) => {
    const resposta = await apiAutenticacao.login(emailUsuario, senha);
    definirSessao(resposta.token, resposta.email);
    return resposta;
  }, [definirSessao]);

  const logout = useCallback(() => {
    limparSessao();
  }, [limparSessao]);

  return {
    token,
    email,
    isAuthenticated: Boolean(token),
    login,
    logout
  };
}
