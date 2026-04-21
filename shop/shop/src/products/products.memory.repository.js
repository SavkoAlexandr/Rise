let products = [];

exports.getAll = () => products;

exports.getById = (id) => products.find((p) => p.id === id);

exports.create = (product) => {
  products.push(product);
  return product;
};

exports.update = (id, data) => {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  products[index] = { ...products[index], ...data };
  return products[index];
};

exports.delete = (id) => {
  products = products.filter((p) => p.id !== id);
};

exports.getByOrderId = (orderId) => {
  return products.filter((p) => p.orderId === orderId);
};

exports.deleteByOrderId = (orderId) => {
  products = products.filter((p) => p.orderId !== orderId);
};
