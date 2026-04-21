const router = require('express').Router();
const controller = require('./products.controller');

//router.get('/', controller.getAll);
router.get('/:productsId', controller.getById);
router.post('/', controller.create);
router.put('/:productsId', controller.update);
router.delete('/:productsId', controller.delete);

router.get('/', (req, res) => {
  res.json({ message: 'Products works' });
});
module.exports = router;
