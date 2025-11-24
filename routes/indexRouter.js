const { Router } = require("express");

const indexRouter = Router();

indexRouter.get('/', (req, res) => res.send("Index"));
indexRouter.get('/about', (req, res) => {
  res.send('About Page');
});
indexRouter.get('/contact', (req, res) => {
  res.send('Contact Page');
});
indexRouter.get('/{*splat}', (req, res) => {
  res.send('404');
});

module.exports = indexRouter;