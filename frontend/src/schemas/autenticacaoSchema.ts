import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("E-mail invalido."),
  senha: z.string().min(1, "Senha obrigatoria.")
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("E-mail invalido."),
  token: z.string().min(1, "Token obrigatorio."),
  novaSenha: z.string().min(1, "Nova senha obrigatoria.")
});
