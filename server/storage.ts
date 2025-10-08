// Storage interface - não necessário para este MVP simples
// O MVP usa apenas comunicação direta com a API do Pluggy

export interface IStorage {
  // Placeholder para futuras funcionalidades
}

export class MemStorage implements IStorage {
  constructor() {}
}

export const storage = new MemStorage();
