import { v4 as uuidv4 } from 'uuid';

import type { Client, ClientCreateBody } from '../../types/entities.js';
import { toFiniteNumber } from '../../utils/number.js';

export function createClient(data: ClientCreateBody = {}): Client {
  return {
    id: data.id ?? uuidv4(),
    fullName: typeof data.fullName === 'string' ? data.fullName : '',
    address: typeof data.address === 'string' ? data.address : '',
    numberPhone: toFiniteNumber(data.numberPhone, 0),
    bonusCard: Boolean(data.bonusCard),
  };
}
