const express = require('express');

const userRouter = require('./resources/users/user.router');
const orderRouter = require('./orders/order.router');
const productsRouter = require('./products/products.router');

const app = express();

app.use(express.json());

app.use('/client', userRouter);
app.use('/order', orderRouter);
app.use('/products', productsRouter);

module.exports = app;
