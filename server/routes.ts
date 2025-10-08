import type { Express } from "express";
import { createServer, type Server } from "http";

// Função auxiliar para obter API Key do Pluggy
async function getPluggyApiKey(req?: any): Promise<string> {
  let clientId = req?.headers?.["x-pluggy-client-id"];
  let clientSecret = req?.headers?.["x-pluggy-client-secret"];

  if (!clientId || !clientSecret) {
    clientId = process.env.PLUGGY_CLIENT_ID;
    clientSecret = process.env.PLUGGY_CLIENT_SECRET;
  }

  if (!clientId || !clientSecret) {
    throw new Error("Credenciais do Pluggy não configuradas");
  }

  const authResponse = await fetch("https://api.pluggy.ai/auth", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      clientId,
      clientSecret,
    }),
  });

  if (!authResponse.ok) {
    const errorData = await authResponse.json();
    console.error("Erro na autenticação Pluggy:", errorData);
    throw new Error("Falha na autenticação com Pluggy");
  }

  const { apiKey } = await authResponse.json();
  return apiKey;
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Criar item no Pluggy (substitui o widget)
  app.post("/api/pluggy/create-item", async (req, res) => {
    try {
      const { connectorId, cpf } = req.body;

      if (!connectorId || !cpf) {
        return res.status(400).json({
          error: "connectorId e cpf são obrigatórios",
        });
      }

      const apiKey = await getPluggyApiKey(req);

      // Criar item no Pluggy
      const createItemResponse = await fetch("https://api.pluggy.ai/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
        body: JSON.stringify({
          connectorId: Number(connectorId),
          parameters: {
            cpf: cpf.replace(/\D/g, ""), // Remove formatação
          },
          clientUserId: `user-${Date.now()}`,
        }),
      });

      if (!createItemResponse.ok) {
        const errorData = await createItemResponse.json();
        console.error("Erro ao criar item no Pluggy:", errorData);
        return res.status(createItemResponse.status).json({
          error: "Falha ao criar conexão bancária",
          details: errorData,
        });
      }

      const itemData = await createItemResponse.json();
      return res.json(itemData);
    } catch (error) {
      console.error("Erro no endpoint /api/pluggy/create-item:", error);
      return res.status(500).json({
        error: "Erro interno do servidor",
        message: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Obter status do item (para polling)
  app.get("/api/pluggy/item/:itemId", async (req, res) => {
    try {
      const { itemId } = req.params;

      if (!itemId) {
        return res.status(400).json({
          error: "itemId é obrigatório",
        });
      }

      const apiKey = await getPluggyApiKey(req);

      // Buscar item no Pluggy
      const itemResponse = await fetch(`https://api.pluggy.ai/items/${itemId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
      });

      if (!itemResponse.ok) {
        const errorData = await itemResponse.json();
        console.error("Erro ao buscar item no Pluggy:", errorData);
        return res.status(itemResponse.status).json({
          error: "Falha ao buscar status da conexão",
          details: errorData,
        });
      }

      const itemData = await itemResponse.json();
      return res.json(itemData);
    } catch (error) {
      console.error("Erro no endpoint /api/pluggy/item/:itemId:", error);
      return res.status(500).json({
        error: "Erro interno do servidor",
        message: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Listar todos os items do usuário
  app.get("/api/pluggy/items", async (req, res) => {
    try {
      const apiKey = await getPluggyApiKey(req);

      const itemsResponse = await fetch("https://api.pluggy.ai/items", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
      });

      if (!itemsResponse.ok) {
        const errorData = await itemsResponse.json();
        console.error("Erro ao buscar items:", errorData);
        return res.status(itemsResponse.status).json({
          error: "Falha ao buscar items",
          details: errorData,
        });
      }

      const itemsData = await itemsResponse.json();
      return res.json(itemsData);
    } catch (error) {
      console.error("Erro no endpoint /api/pluggy/items:", error);
      return res.status(500).json({
        error: "Erro interno do servidor",
        message: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // [LEGACY] Endpoint antigo para compatibilidade (caso necessário)
  app.get("/api/pluggy/connect-token", async (req, res) => {
    try {
      const apiKey = await getPluggyApiKey(req);

      // Gerar Connect Token com clientUserId fixo para manter items associados
      const connectTokenResponse = await fetch("https://api.pluggy.ai/connect_token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
        body: JSON.stringify({
          clientUserId: "demo-user-1",
        }),
      });

      if (!connectTokenResponse.ok) {
        const errorData = await connectTokenResponse.json();
        console.error("Erro ao gerar Connect Token:", errorData);
        return res.status(connectTokenResponse.status).json({
          error: "Falha ao gerar Connect Token",
          details: errorData,
        });
      }

      const { accessToken } = await connectTokenResponse.json();
      return res.json({ accessToken });
    } catch (error) {
      console.error("Erro no endpoint /api/pluggy/connect-token:", error);
      return res.status(500).json({
        error: "Erro interno do servidor",
        message: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Buscar accounts de um item
  app.get("/api/pluggy/items/:itemId/accounts", async (req, res) => {
    try {
      const { itemId } = req.params;

      if (!itemId) {
        return res.status(400).json({
          error: "itemId é obrigatório",
        });
      }

      const apiKey = await getPluggyApiKey(req);

      const accountsResponse = await fetch(`https://api.pluggy.ai/accounts?itemId=${itemId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
      });

      if (!accountsResponse.ok) {
        const errorData = await accountsResponse.json();
        console.error("Erro ao buscar accounts:", errorData);
        return res.status(accountsResponse.status).json({
          error: "Falha ao buscar contas",
          details: errorData,
        });
      }

      const accountsData = await accountsResponse.json();
      return res.json(accountsData);
    } catch (error) {
      console.error("Erro no endpoint /api/pluggy/items/:itemId/accounts:", error);
      return res.status(500).json({
        error: "Erro interno do servidor",
        message: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Buscar transações de uma account
  app.get("/api/pluggy/transactions", async (req, res) => {
    try {
      const { accountId, from, to } = req.query;

      if (!accountId) {
        return res.status(400).json({
          error: "accountId é obrigatório",
        });
      }

      const apiKey = await getPluggyApiKey(req);

      // Construir URL com parâmetros
      let url = `https://api.pluggy.ai/transactions?accountId=${accountId}`;
      if (from) url += `&from=${from}`;
      if (to) url += `&to=${to}`;

      const transactionsResponse = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
      });

      if (!transactionsResponse.ok) {
        const errorData = await transactionsResponse.json();
        console.error("Erro ao buscar transações:", errorData);
        return res.status(transactionsResponse.status).json({
          error: "Falha ao buscar transações",
          details: errorData,
        });
      }

      const transactionsData = await transactionsResponse.json();
      return res.json(transactionsData);
    } catch (error) {
      console.error("Erro no endpoint /api/pluggy/transactions:", error);
      return res.status(500).json({
        error: "Erro interno do servidor",
        message: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Buscar bills (faturas) de uma conta de cartão de crédito
  app.get("/api/pluggy/bills", async (req, res) => {
    try {
      const { accountId } = req.query;

      if (!accountId) {
        return res.status(400).json({
          error: "accountId é obrigatório",
        });
      }

      const apiKey = await getPluggyApiKey(req);

      const billsResponse = await fetch(`https://api.pluggy.ai/bills?accountId=${accountId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
      });

      if (!billsResponse.ok) {
        const errorData = await billsResponse.json();
        console.error("Erro ao buscar bills:", errorData);
        return res.status(billsResponse.status).json({
          error: "Falha ao buscar faturas",
          details: errorData,
        });
      }

      const billsData = await billsResponse.json();
      return res.json(billsData);
    } catch (error) {
      console.error("Erro no endpoint /api/pluggy/bills:", error);
      return res.status(500).json({
        error: "Erro interno do servidor",
        message: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
