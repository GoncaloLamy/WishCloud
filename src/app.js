const express = require('express');
const rootRouter = require('./routers/rootRouter');

const app = express();

app.use(express.json());
app.use(express.static('public'));
app.use(rootRouter);

module.exports = app;