import { Router } from 'express';

import * as controller from './client.controller.js';

const router = Router();

router.get('/', controller.getAll);
router.get('/:clientId/order', controller.getOrdersByClient);
router.get('/:clientId', controller.getById);
router.post('/', controller.create);
router.put('/:clientId', controller.update);
router.delete('/:clientId', controller.deleteById);

export default router;
