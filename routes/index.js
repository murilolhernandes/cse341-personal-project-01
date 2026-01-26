const express = require('express');

const router = express.Router();

router.use('/', require('./swagger'));

router.get('/', (req, res) => {
  //#swagger.tags=['Hello World']
  res.send('Hello World');
});

router.use('/recipes', require('./recipes'));

router.use('/authors', require('./authors'));

module.exports = router;