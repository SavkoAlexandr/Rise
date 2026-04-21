let orders = [];

exports.getAll = () => orders;

exports.getById = (id) => orders.find((o) => o.id === id);

exports.create = (order) => {
  orders.push(order);
  return order;
};

exports.update = (id, data) => {
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return null;

  orders[index] = { ...orders[index], ...data };
  return orders[index];
};

exports.delete = (id) => {
  orders = orders.filter((o) => o.id !== id);
};

exports.getByUserId = (userId) => {
  return orders.filter((o) => o.userId === userId);
};

exports.deleteByUserId = (userId) => {
  orders = orders.filter((o) => o.userId !== userId);
};
