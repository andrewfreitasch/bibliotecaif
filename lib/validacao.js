import { z } from "zod";

const anoAtual = new Date().getFullYear();

export const livroSchema = z.object({
  titulo: z.string().trim().min(1, "Informe o título.").max(150, "Máximo de 150 caracteres."),
  autor: z.string().trim().min(1, "Informe o autor.").max(100, "Máximo de 100 caracteres."),
  ano_publicacao: z
    .number({ error: "Informe um ano válido." })
    .int("Informe um ano válido.")
    .min(1000, "Ano inválido.")
    .max(anoAtual, `O ano não pode ser maior que ${anoAtual}.`)
    .nullable(),
  quantidade: z
    .number({ error: "Informe a quantidade." })
    .int("A quantidade deve ser um número inteiro.")
    .min(0, "A quantidade não pode ser negativa."),
});

export const usuarioSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome.").max(100, "Máximo de 100 caracteres."),
  email: z.email("Informe um e-mail válido.").max(100),
  telefone: z.string().trim().max(20, "Máximo de 20 caracteres.").nullable(),
});

export const emprestimoSchema = z.object({
  usuario_id: z.number({ error: "Escolha um usuário." }).int().positive("Escolha um usuário."),
  livro_id: z.number({ error: "Escolha um livro." }).int().positive("Escolha um livro."),
});
