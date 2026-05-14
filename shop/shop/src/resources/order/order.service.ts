import * as clientRepo from '../client/client.memory.repository.js';
import * as orderRepo from './order.memory.repository.js';
import * as productRepo from '../products/products.memory.repository.js';
import type { Order, OrderUpdateBody, Product } from '../../types/entities.js';

export function getAll(): Order[] {
  return orderRepo.getAll();
}

export function getById(id: string): Order | undefined {
  return orderRepo.getById(id);
}

export function getProductsByOrderId(orderId: string): Product[] {
  return productRepo.getByOrderId(orderId);
}

export function create(data: Order): Order | null {
  const client = clientRepo.getById(data.clientId);
  if (!client) {
    return null;
  }
  return orderRepo.create(data);
}

export function update(id: string, data: OrderUpdateBody): Order | null {
  return orderRepo.update(id, data);
}

export function deleteById(id: string): void {
  productRepo.deleteByOrderId(id);
  orderRepo.deleteById(id);
}
