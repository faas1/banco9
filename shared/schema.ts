import { z } from "zod";

// Banco Brasileiro
export const bankSchema = z.object({
  id: z.number(),
  name: z.string(),
  imageUrl: z.string().optional(),
});

export type Bank = z.infer<typeof bankSchema>;

// CPF com validação
export const cpfSchema = z.string()
  .min(11, "CPF deve ter 11 dígitos")
  .max(14, "CPF inválido")
  .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$|^\d{11}$/, "CPF inválido");

// Pluggy Item Response (API direta)
export const pluggyItemResponseSchema = z.object({
  id: z.string(),
  connector: z.object({
    id: z.number(),
    name: z.string(),
  }),
  status: z.string(),
  executionStatus: z.string(),
  error: z.object({
    code: z.string().optional(),
    message: z.string().optional(),
  }).optional(),
  parameter: z.object({
    name: z.string().optional(),
    label: z.string().optional(),
    type: z.string().optional(),
    imageData: z.string().optional(), // Base64 QR code
    data: z.string().optional(),
  }).optional(),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
});

export type PluggyItemResponse = z.infer<typeof pluggyItemResponseSchema>;

// Execution Status possíveis
export type PluggyExecutionStatus = 
  | 'CREATING'
  | 'LOGIN_IN_PROGRESS' 
  | 'ACCOUNTS_IN_PROGRESS'
  | 'TRANSACTIONS_IN_PROGRESS'
  | 'WAITING_USER_INPUT'
  | 'WAITING_USER_ACTION'
  | 'SUCCESS'
  | 'ERROR'
  | 'PARTIAL_SUCCESS';

// Status da conexão
export type ConnectionStatus = 'idle' | 'creating' | 'waiting' | 'success' | 'error';

// Lista de bancos brasileiros principais
export const BRAZILIAN_BANKS: Bank[] = [
  { id: 201, name: "Banco do Brasil" },
  { id: 202, name: "Santander" },
  { id: 203, name: "Bradesco" },
  { id: 204, name: "Itaú" },
  { id: 205, name: "Caixa Econômica" },
  { id: 206, name: "Nubank" },
  { id: 207, name: "Inter" },
  { id: 208, name: "C6 Bank" },
  { id: 209, name: "Original" },
  { id: 210, name: "BTG Pactual" },
];
