export interface Client {
  id: string;
  fullName: string;
  address: string;
  numberPhone: number;
  bonusCard: boolean;
}

export interface Order {
  id: string;
  orderNumber: number;
  numbers: number;
  clientId: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  ageOfIssue: number;
  lifeTime: number;
  orderId: string;
}

export interface ApiMessage {
  message: string;
}

export interface RootInfo {
  message: string;
  routes: {
    client: string;
    order: string;
    products: string;
  };
}

export type ClientCreateBody = Partial<Omit<Client, 'id'>> & { id?: string };

export type ClientUpdateBody = Partial<Omit<Client, 'id'>>;

export type OrderCreateBody = Partial<Omit<Order, 'id' | 'clientId'>> & {
  id?: string;
  clientId?: string;
};

export type OrderUpdateBody = Partial<Omit<Order, 'id'>>;

export type ProductCreateBody = Partial<Omit<Product, 'id' | 'orderId'>> & {
  id?: string;
  orderId?: string;
};

export type ProductUpdateBody = Partial<Omit<Product, 'id'>>;
