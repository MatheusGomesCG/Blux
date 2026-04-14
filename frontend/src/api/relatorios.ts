import clienteApi from "./cliente";

export async function baixarRelatorioCsv(): Promise<Blob> {
  const response = await clienteApi.get("/api/relatorios", { responseType: "blob" });
  return response.data as Blob;
}
