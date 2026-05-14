import { Router } from 'express';

import * as controller from './products.controller.js';

const router = Router();

router.get('/', controller.getAll);
router.get('/:productsId', controller.getById);
router.post('/', controller.create);
router.put('/:productsId', controller.update);
router.delete('/:productsId', controller.deleteById);

export default router;
