import { Equipamento, ListaPaginada } from "./types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

export function getToken() {
  return localStorage.getItem("gestaoequipamentos_token");
}

export function setToken(token: string | null) {
  if (!token) {
    localStorage.removeItem("gestaoequipamentos_token");
    return;
  }
  localStorage.setItem("gestaoequipamentos_token", token);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers = new Headers(options.headers ?? {});
  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensagem ?? error.message ?? "Erro inesperado.");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  login: (email: string, senha: string) =>
    request<{ token: string; expiraEm: string; email: string }>("/api/autenticacao/login", {
      method: "POST",
      body: JSON.stringify({ email, senha })
    }),
  esqueciSenha: (email: string) =>
    request<{ token: string; mensagem: string }>("/api/autenticacao/esqueci-senha", {
      method: "POST",
      body: JSON.stringify({ email })
    }),
  redefinirSenha: (email: string, token: string, novaSenha: string) =>
    request<{ mensagem: string }>("/api/autenticacao/redefinir-senha", {
      method: "POST",
      body: JSON.stringify({ email, token, novaSenha })
    }),
  buscarEquipamentos: (params: URLSearchParams) =>
    request<ListaPaginada<Equipamento>>("/api/equipamentos?" + params.toString()),
  listarEquipamentos: () => request<Equipamento[]>("/api/equipamentos/lista"),
  obterEquipamento: (id: number) => request<Equipamento>(`/api/equipamentos/${id}`),
  cadastrarEquipamento: (payload: unknown) =>
    request<Equipamento>("/api/equipamentos", { method: "POST", body: JSON.stringify(payload) }),
  atualizarEquipamento: (id: number, payload: unknown) =>
    request<Equipamento>(`/api/equipamentos/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  removerEquipamento: (id: number) => request<void>(`/api/equipamentos/${id}`, { method: "DELETE" }),
  baixarRelatorio: async () => {
    const token = getToken();
    const response = await fetch(`${API_URL}/api/relatorios`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined
    });
    if (!response.ok) {
      throw new Error("Erro ao gerar relatorio.");
    }
    return response.blob();
  }
};
