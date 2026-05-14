import type { Product, ProductUpdateBody } from '../../types/entities.js';

let products: Product[] = [];

export function getAll(): Product[] {
  return products;
}

export function getById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function create(product: Product): Product {
  products.push(product);
  return product;
}

export function update(id: string, data: ProductUpdateBody): Product | null {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return null;
  }
  const current = products[index];
  if (current === undefined) {
    return null;
  }
  const merged: Product = { ...current, ...data };
  products[index] = merged;
  return merged;
}

export function deleteById(id: string): void {
  products = products.filter((p) => p.id !== id);
}

export function getByOrderId(orderId: string): Product[] {
  return products.filter((p) => p.orderId === orderId);
}

export function deleteByOrderId(orderId: string): void {
  products = products.filter((p) => p.orderId !== orderId);
}
