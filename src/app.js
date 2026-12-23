const express = require('express');
const router = require('./routers/router');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(express.static('public'));
app.use(router);
app.use(errorHandler);

module.exports = app;