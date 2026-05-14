import type { Client, ClientUpdateBody } from '../../types/entities.js';

let clients: Client[] = [];

export function getAll(): Client[] {
  return clients;
}

export function getById(id: string): Client | undefined {
  return clients.find((c) => c.id === id);
}

export function create(client: Client): Client {
  clients.push(client);
  return client;
}

export function update(id: string, data: ClientUpdateBody): Client | null {
  const index = clients.findIndex((c) => c.id === id);
  if (index === -1) {
    return null;
  }
  const current = clients[index];
  if (current === undefined) {
    return null;
  }
  const merged: Client = { ...current, ...data };
  clients[index] = merged;
  return merged;
}

export function deleteById(id: string): void {
  clients = clients.filter((c) => c.id !== id);
}
