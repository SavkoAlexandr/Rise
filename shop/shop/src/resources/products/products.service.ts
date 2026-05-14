import * as orderRepo from '../order/order.memory.repository.js';
import * as productRepo from './products.memory.repository.js';
import type { Product, ProductUpdateBody } from '../../types/entities.js';

export function getAll(): Product[] {
  return productRepo.getAll();
}

export function getById(id: string): Product | undefined {
  return productRepo.getById(id);
}

export function create(data: Product): Product | null {
  const order = orderRepo.getById(data.orderId);
  if (!order) {
    return null;
  }
  return productRepo.create(data);
}

export function update(id: string, data: ProductUpdateBody): Product | null {
  return productRepo.update(id, data);
}

export function deleteById(id: string): void {
  productRepo.deleteById(id);
}
