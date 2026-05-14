import type { RequestHandler } from 'express';

import { createOrder } from './order.model.js';
import * as service from './order.service.js';
import { getFirstQueryString } from '../../utils/query-param.js';
import type { ApiMessage, Order, OrderCreateBody, OrderUpdateBody, Product } from '../../types/entities.js';

interface OrderParams {
  orderId: string;
}

export const getAll: RequestHandler<Record<string, never>, Order[]> = (_req, res) =>
  res.json(service.getAll());

export const getById: RequestHandler<OrderParams, Order | ApiMessage> = (req, res) => {
  const item = service.getById(req.params.orderId);
  if (!item) {
    return res.status(404).json({ message: 'Order not found' });
  }
  return res.json(item);
};

export const getProducts: RequestHandler<OrderParams, Product[] | ApiMessage> = (req, res) => {
  const item = service.getById(req.params.orderId);
  if (!item) {
    return res.status(404).json({ message: 'Order not found' });
  }
  return res.json(service.getProductsByOrderId(req.params.orderId));
};

export const create: RequestHandler<Record<string, never>, Order | ApiMessage, OrderCreateBody> = (
  req,
  res,
) => {
  const clientId = req.body.clientId ?? getFirstQueryString(req.query, 'clientId') ?? '';
  const order = createOrder({ ...req.body, clientId });
  const created = service.create(order);
  if (!created) {
    return res.status(400).json({
      message: 'Client not found; pass clientId in body or query',
    });
  }
  return res.status(201).json(created);
};

export const update: RequestHandler<OrderParams, Order | ApiMessage, OrderUpdateBody> = (req, res) => {
  const item = service.update(req.params.orderId, req.body);
  if (!item) {
    return res.status(404).json({ message: 'Order not found' });
  }
  return res.json(item);
};

export const deleteById: RequestHandler<OrderParams> = (req, res) => {
  const existed = service.getById(req.params.orderId);
  if (!existed) {
    return res.status(404).json({ message: 'Order not found' });
  }
  service.deleteById(req.params.orderId);
  return res.status(204).send();
};
