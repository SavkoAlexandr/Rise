import { v4 as uuidv4 } from 'uuid';

import type { Product } from '../../types/entities.js';
import { toFiniteNumber } from '../../utils/number.js';

export function createProduct(
  data: Partial<Omit<Product, 'id'>> & { id?: string } = {},
): Product {
  return {
    id: data.id ?? uuidv4(),
    name: typeof data.name === 'string' ? data.name : '',
    price: toFiniteNumber(data.price, 0),
    ageOfIssue: toFiniteNumber(data.ageOfIssue, 0),
    lifeTime: toFiniteNumber(data.lifeTime, 0),
    orderId: data.orderId ?? '',
  };
}
