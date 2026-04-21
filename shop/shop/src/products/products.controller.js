const service = require('./products.service');
const { v4: uuid } = require('uuid');

exports.getAll = (req, res) => {
  res.json(service.getAll());
};

exports.getById = (req, res) => {
  const item = service.getById(req.params.productsId);
  if (!item) return res.status(404).send('Not found');
  res.json(item);
};

exports.create = (req, res) => {
  const product = { id: uuid(), ...req.body };
  res.status(201).json(service.create(product));
};

exports.update = (req, res) => {
  const item = service.update(req.params.productsId, req.body);
  if (!item) return res.status(404).send('Not found');
  res.json(item);
};

exports.delete = (req, res) => {
  service.delete(req.params.productsId);
  res.status(204).send();
};
