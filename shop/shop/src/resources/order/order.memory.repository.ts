import type { Order, OrderUpdateBody } from '../../types/entities.js';

let orders: Order[] = [];

export function getAll(): Order[] {
  return orders;
}

export function getById(id: string): Order | undefined {
  return orders.find((o) => o.id === id);
}

export function create(order: Order): Order {
  orders.push(order);
  return order;
}

export function update(id: string, data: OrderUpdateBody): Order | null {
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) {
    return null;
  }
  const current = orders[index];
  if (current === undefined) {
    return null;
  }
  const merged: Order = { ...current, ...data };
  orders[index] = merged;
  return merged;
}

export function deleteById(id: string): void {
  orders = orders.filter((o) => o.id !== id);
}

export function getByClientId(clientId: string): Order[] {
  return orders.filter((o) => o.clientId === clientId);
}

export function deleteByClientId(clientId: string): void {
  orders = orders.filter((o) => o.clientId !== clientId);
}
