import type { RequestHandler } from 'express';

import { createProduct } from './products.model.js';
import * as service from './products.service.js';
import { getFirstQueryString } from '../../utils/query-param.js';
import type { ApiMessage, Product, ProductCreateBody, ProductUpdateBody } from '../../types/entities.js';

interface ProductParams {
  productsId: string;
}

export const getAll: RequestHandler<Record<string, never>, Product[]> = (_req, res) =>
  res.json(service.getAll());

export const getById: RequestHandler<ProductParams, Product | ApiMessage> = (req, res) => {
  const item = service.getById(req.params.productsId);
  if (!item) {
    return res.status(404).json({ message: 'Product not found' });
  }
  return res.json(item);
};

export const create: RequestHandler<Record<string, never>, Product | ApiMessage, ProductCreateBody> = (
  req,
  res,
) => {
  const orderId = req.body.orderId ?? getFirstQueryString(req.query, 'orderId') ?? '';
  const product = createProduct({ ...req.body, orderId });
  const created = service.create(product);
  if (!created) {
    return res.status(400).json({
      message: 'Order not found; pass orderId in body or query',
    });
  }
  return res.status(201).json(created);
};

export const update: RequestHandler<ProductParams, Product | ApiMessage, ProductUpdateBody> = (req, res) => {
  const item = service.update(req.params.productsId, req.body);
  if (!item) {
    return res.status(404).json({ message: 'Product not found' });
  }
  return res.json(item);
};

export const deleteById: RequestHandler<ProductParams> = (req, res) => {
  const existed = service.getById(req.params.productsId);
  if (!existed) {
    return res.status(404).json({ message: 'Product not found' });
  }
  service.deleteById(req.params.productsId);
  return res.status(204).send();
};
