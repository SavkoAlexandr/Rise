const service = require('./order.service');
const { v4: uuid } = require('uuid');

exports.getAll = (req, res) => {
  res.json(service.getAll());
};

exports.getById = (req, res) => {
  const item = service.getById(req.params.orderId);
  if (!item) return res.status(404).send('Not found');
  res.json(item);
};

exports.create = (req, res) => {
  const order = { id: uuid(), ...req.body };
  res.status(201).json(service.create(order));
};

exports.update = (req, res) => {
  const item = service.update(req.params.orderId, req.body);
  if (!item) return res.status(404).send('Not found');
  res.json(item);
};

exports.delete = (req, res) => {
  service.delete(req.params.orderId);
  res.status(204).send();
};

exports.getProducts = (req, res) => {
  res.json(service.getProducts(req.params.orderId));
};
