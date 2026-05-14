import express from 'express';

import clientRouter from './resources/client/client.router.js';
import orderRouter from './resources/order/order.router.js';
import productsRouter from './resources/products/products.router.js';
import type { RootInfo } from './types/entities.js';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  const payload: RootInfo = {
    message: 'Online store API',
    routes: {
      client: '/client',
      order: '/order',
      products: '/products',
    },
  };
  return res.json(payload);
});

app.use('/client', clientRouter);
app.use('/order', orderRouter);
app.use('/products', productsRouter);

export default app;
