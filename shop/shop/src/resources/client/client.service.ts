import * as clientRepo from './client.memory.repository.js';
import * as orderRepo from '../order/order.memory.repository.js';
import * as productRepo from '../products/products.memory.repository.js';
import type { Client, ClientUpdateBody, Order } from '../../types/entities.js';

export function getAll(): Client[] {
  return clientRepo.getAll();
}

export function getById(id: string): Client | undefined {
  return clientRepo.getById(id);
}

export function getOrdersByClientId(clientId: string): Order[] {
  return orderRepo.getByClientId(clientId);
}

export function create(data: Client): Client {
  return clientRepo.create(data);
}

export function update(id: string, data: ClientUpdateBody): Client | null {
  return clientRepo.update(id, data);
}

export function deleteById(id: string): void {
  const orders = orderRepo.getByClientId(id);
  orders.forEach((o) => {
    productRepo.deleteByOrderId(o.id);
  });
  orderRepo.deleteByClientId(id);
  clientRepo.deleteById(id);
}
