import { Router } from 'express';

import * as controller from './order.controller.js';

const router = Router();

router.get('/', controller.getAll);
router.get('/:orderId/products', controller.getProducts);
router.get('/:orderId', controller.getById);
router.post('/', controller.create);
router.put('/:orderId', controller.update);
router.delete('/:orderId', controller.deleteById);

export default router;
