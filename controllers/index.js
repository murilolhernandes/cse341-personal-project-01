const mongodb = require('../db/connect');

const ObjectId = require('mongodb').ObjectId;

const baseController = {}

baseController.getAll = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  const result = await mongodb.getDb().db().collection('recipes').find();
  result.toArray().then((recipes) => {
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(recipes);
  }).catch((err) => {
    res.status(400).json({ message: err });
  });
};

baseController.getSingle = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  const recipeId = new ObjectId(req.params.id);
  const result = await mongodb.getDb().db().collection('recipes').find({ _id: recipeId });
  result.toArray().then((recipe) => {
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(recipe[0]);
  }).catch((err) => {
    res.status(400).json({ message: err });
  });
};

baseController.addRecipe = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  const recipe = {
    name: req.body.name,
    recipeRating: req.body.recipeRating,
    description: req.body.description,
    author: req.body.author,
    prepTime: req.body.prepTime,
    cookTime: req.body.cookTime,
    additionalTime: req.body.additionalTime,
    totalTime: req.body.totalTime,
    serving: req.body.serving,
    ingredients: req.body.ingredients,
    steps: req.body.steps
  };
  const result = await mongodb.getDb().db().collection('recipes').insertOne(recipe);
  if (result.acknowledged > 0) {
    res.status(201).json(result);
  } else {
    res.status(500).json(result.error || 'Some error occurred while creating the recipe.');
  }
};

baseController.updateRecipe = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  const recipeId = new ObjectId(req.params.id);
  const recipe = {
    name: req.body.name,
    recipeRating: req.body.recipeRating,
    description: req.body.description,
    author: req.body.author,
    prepTime: req.body.prepTime,
    cookTime: req.body.cookTime,
    additionalTime: req.body.additionalTime,
    totalTime: req.body.totalTime,
    serving: req.body.serving,
    ingredients: req.body.ingredients,
    steps: req.body.steps
  };
  const result = await mongodb.getDb().db().collection('recipes').replaceOne({ _id: recipeId }, recipe);
  if (result.modifiedCount > 0) {
    res.status(204).send();
  } else {
    res.status(500).json(result.error || 'Some error occurred while updating the recipe.');
  }
};

baseController.deleteRecipe = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  const recipeId = new ObjectId(req.params.id);
  const result = await mongodb.getDb().db().collection('recipes').deleteOne({ _id: recipeId });
  if (result.deletedCount > 0) {
    res.status(204).send();
  } else {
    res.status(500).json(result.error || 'Some error occurred while deleting the recipe.');
  }
};

module.exports = baseController;