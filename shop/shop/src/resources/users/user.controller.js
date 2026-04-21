const service = require('./user.service');

exports.getAll = (req, res) => {
  res.json(service.getAll());
};

exports.getById = (req, res) => {
  const user = service.getById(req.params.userId);
  if (!user) return res.status(404).send('User not found');
  res.json(user);
};

exports.create = (req, res) => {
  const user = service.create(req.body);
  res.status(201).json(user);
};

exports.update = (req, res) => {
  const user = service.update(req.params.userId, req.body);
  if (!user) return res.status(404).send('User not found');
  res.json(user);
};

exports.delete = (req, res) => {
  service.delete(req.params.userId);
  res.status(204).send();
};
