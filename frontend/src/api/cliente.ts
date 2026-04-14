import axios, { AxiosError } from "axios";
import { obterTokenAutenticacao } from "../store/autenticacaoStore";

const clienteApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:5000"
});

clienteApi.interceptors.request.use((config) => {
  const token = obterTokenAutenticacao();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

clienteApi.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ mensagem?: string }>) => {
    const mensagem = error.response?.data?.mensagem ?? error.message ?? "Erro inesperado.";
    return Promise.reject(new Error(mensagem));
  }
);

export default clienteApi;
