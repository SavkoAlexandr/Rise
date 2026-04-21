const router = require('express').Router();
const controller = require('./order.controller');

router.get('/', controller.getAll);
router.get('/:orderId', controller.getById);
router.post('/', controller.create);
router.put('/:orderId', controller.update);
router.delete('/:orderId', controller.delete);

router.get('/:orderId/products', controller.getProducts);

module.exports = router;
