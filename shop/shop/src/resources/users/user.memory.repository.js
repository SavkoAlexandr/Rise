let clients = [];

exports.getAll = () => clients;

exports.getById = (id) => clients.find((c) => c.id === id);

exports.create = (client) => {
  clients.push(client);
  return client;
};

exports.update = (id, data) => {
  const index = clients.findIndex((c) => c.id === id);
  if (index === -1) return null;

  clients[index] = { ...clients[index], ...data };
  return clients[index];
};

exports.delete = (id) => {
  clients = clients.filter((c) => c.id !== id);
};
