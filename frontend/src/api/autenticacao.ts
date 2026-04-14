import clienteApi from "./cliente";
import { LoginResposta } from "../types";

export async function login(email: string, senha: string): Promise<LoginResposta> {
  const response = await clienteApi.post<LoginResposta>("/api/autenticacao/login", { email, senha });
  return response.data;
}

export async function esqueciSenha(email: string): Promise<{ token: string; mensagem: string }> {
  const response = await clienteApi.post<{ token: string; mensagem: string }>(
    "/api/autenticacao/esqueci-senha",
    { email }
  );
  return response.data;
}

export async function redefinirSenha(
  email: string,
  token: string,
  novaSenha: string
): Promise<{ mensagem: string }> {
  const response = await clienteApi.post<{ mensagem: string }>("/api/autenticacao/redefinir-senha", {
    email,
    token,
    novaSenha
  });
  return response.data;
}
