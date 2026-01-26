const express = require('express');
const { authorValidation, validate } = require('../utilities/validation');
const router = express.Router();

const indexController = require("../controllers");

router.get('/', indexController.getAllAuthors);

router.get('/:id', indexController.getSingleAuthor);

router.post('/', 
  authorValidation(),
  validate, 
  indexController.addAuthor);

router.put('/:id', 
  authorValidation(),
  validate, 
  indexController.updateAuthor);

router.delete('/:id', indexController.deleteAuthor);

module.exports = router;