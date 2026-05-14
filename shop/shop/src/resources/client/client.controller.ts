import type { RequestHandler } from 'express';

import { createClient } from './client.model.js';
import * as service from './client.service.js';
import type { ApiMessage, Client, ClientCreateBody, ClientUpdateBody, Order } from '../../types/entities.js';

interface ClientParams {
  clientId: string;
}

export const getAll: RequestHandler<Record<string, never>, Client[]> = (_req, res) =>
  res.json(service.getAll());

export const getById: RequestHandler<ClientParams, Client | ApiMessage> = (req, res) => {
  const client = service.getById(req.params.clientId);
  if (!client) {
    return res.status(404).json({ message: 'Client not found' });
  }
  return res.json(client);
};

export const getOrdersByClient: RequestHandler<ClientParams, Order[] | ApiMessage> = (req, res) => {
  const client = service.getById(req.params.clientId);
  if (!client) {
    return res.status(404).json({ message: 'Client not found' });
  }
  return res.json(service.getOrdersByClientId(req.params.clientId));
};

export const create: RequestHandler<Record<string, never>, Client, ClientCreateBody> = (req, res) => {
  const client = createClient(req.body);
  return res.status(201).json(service.create(client));
};

export const update: RequestHandler<ClientParams, Client | ApiMessage, ClientUpdateBody> = (req, res) => {
  const client = service.update(req.params.clientId, req.body);
  if (!client) {
    return res.status(404).json({ message: 'Client not found' });
  }
  return res.json(client);
};

export const deleteById: RequestHandler<ClientParams> = (req, res) => {
  const existed = service.getById(req.params.clientId);
  if (!existed) {
    return res.status(404).json({ message: 'Client not found' });
  }
  service.deleteById(req.params.clientId);
  return res.status(204).send();
};
