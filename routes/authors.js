const express = require('express');
const { authorValidation, validate } = require('../utilities/validation');
const { isAuthenticated } = require('../utilities/authenticate');
const router = express.Router();

const indexController = require("../controllers");

router.get('/', indexController.getAllAuthors);

router.get('/:id', indexController.getSingleAuthor);

router.post('/',
  isAuthenticated,
  authorValidation(),
  validate, 
  indexController.addAuthor);

router.put('/:id',
  isAuthenticated,
  authorValidation(),
  validate, 
  indexController.updateAuthor);

router.delete('/:id', isAuthenticated, indexController.deleteAuthor);

module.exports = router;