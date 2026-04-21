const repo = require('./order.memory.repository');
const productRepo = require('../products/products.memory.repository');

exports.getAll = () => repo.getAll();

exports.getById = (id) => repo.getById(id);

exports.create = (data) => repo.create(data);

exports.update = (id, data) => repo.update(id, data);

exports.delete = (id) => {
  repo.delete(id);
  productRepo.deleteByOrderId(id); // 💥 каскад
};

exports.getProducts = (orderId) => {
  return productRepo.getByOrderId(orderId);
};
