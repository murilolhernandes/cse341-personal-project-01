const express = require('express');
const { recipeValidation, validate } = require('../utilities/validation');
const router = express.Router();

const indexController = require("../controllers");

router.get('/', indexController.getAllRecipes);

router.get('/:id', indexController.getSingleRecipe);

router.post('/', 
  recipeValidation(),
  validate, 
  indexController.addRecipe);

router.put('/:id', 
  recipeValidation(),
  validate, 
  indexController.updateRecipe);

router.delete('/:id', indexController.deleteRecipe);

module.exports = router;