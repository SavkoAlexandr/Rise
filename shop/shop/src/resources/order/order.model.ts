import { v4 as uuidv4 } from 'uuid';

import type { Order } from '../../types/entities.js';
import { toFiniteNumber } from '../../utils/number.js';

export function createOrder(
  data: Partial<Omit<Order, 'id'>> & { id?: string } = {},
): Order {
  return {
    id: data.id ?? uuidv4(),
    orderNumber: toFiniteNumber(data.orderNumber, 0),
    numbers: toFiniteNumber(data.numbers, 0),
    clientId: data.clientId ?? '',
  };
}
