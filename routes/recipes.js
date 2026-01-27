const express = require('express');
const { recipeValidation, validate } = require('../utilities/validation');
const { isAuthenticated } = require('../utilities/authenticate');
const router = express.Router();

const indexController = require("../controllers");

router.get('/', indexController.getAllRecipes);

router.get('/:id', indexController.getSingleRecipe);

router.post('/',
  isAuthenticated,
  recipeValidation(),
  validate, 
  indexController.addRecipe);

router.put('/:id',
  isAuthenticated,
  recipeValidation(),
  validate, 
  indexController.updateRecipe);

router.delete('/:id', isAuthenticated, indexController.deleteRecipe);

module.exports = router;