const repo = require('./user.memory.repository');
const orderRepo = require('../../orders/order.memory.repository');

exports.getAll = () => repo.getAll();

exports.getById = (id) => repo.getById(id);

exports.create = (data) => repo.create(data);

exports.update = (id, data) => repo.update(id, data);

exports.delete = (id) => {
  repo.delete(id);
  orderRepo.deleteByUserId(id);
};
