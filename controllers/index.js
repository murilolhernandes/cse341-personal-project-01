const mongodb = require('../db/connect');

const ObjectId = require('mongodb').ObjectId;

const baseController = {}

// Authors route functions
baseController.getAllAuthors = async (req, res, next) => {
  //#swagger.tags=['Authors']
  try {
    const authors = await mongodb.getDb().db().collection('authors').find().toArray();
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(authors);
  } catch (err) {
    console.error("Error getting authors:", err);
    res.status(500).json({ message: 'Some error occurred while fetching the authors.', error: err.message })
  }
};

baseController.getSingleAuthor = async (req, res, next) => {
  //#swagger.tags=['Authors']
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json("Must use a valid author ID to find an author.");
    }
    const authorId = new ObjectId(req.params.id);
    const result = await mongodb.getDb().db().collection('authors').findOne({ _id: authorId });
    if (!result) {
      return res.status(404).json('Author not found.');
    }
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(result);
  } catch (err) {
    console.error("Error getting author:", err);
    res.status(500).json({ message: 'Some error occurred while fetching the author.', error: err.message })
  }
}

baseController.addAuthor = async (req, res, next) => {
  //#swagger.tags=['Authors']
  try {
      const author = {
      firstName: req.body.firstName,
      lastName: req.body.lastName
    };
    const result = await mongodb.getDb().db().collection('authors').insertOne(author);
    if (result.acknowledged > 0) {
      res.status(201).json(result);
    } else {
      res.status(500).json({ message: 'Failed to create author.' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Some error occurred while creating the author.', error: err.message })
  }
};

baseController.updateAuthor = async (req, res, next) => {
  //#swagger.tags=['Authors']
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json('Must use a valid ID to update an author.');
    }
    const authorId = new ObjectId(req.params.id);
    const author = {
      firstName: req.body.firstName,
      lastName: req.body.lastName
    };
    const result = await mongodb.getDb().db().collection('authors').replaceOne({ _id: authorId }, author);
    if (result.modifiedCount > 0) {
      res.status(204).send();
    } else {
      if (result.matchedCount === 0) {
      res.status(404).json('Author not found.');
      } else {
        res.status(204).send();
      }
    }
  } catch (err) {
    res.status(500).json({ message: 'Some error occurred while updating the author.', error: err.message })
  }
};

baseController.deleteAuthor = async (req, res, next) => {
  //#swagger.tags=['Authors']
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json('Must use a valid ID to delete an author.');
    }
    const authIdString = req.params.id;
    const authId = new ObjectId(authIdString);
    const result = await mongodb.getDb().db().collection('authors').deleteOne({ _id: authId });
    if (result.deletedCount > 0) {
      const recipeResult = await mongodb.getDb().db().collection('recipes').deleteMany({ authorId: authId });
      console.log(`Deleted ${recipeResult.deletedCount} recipes for author ${authIdString}`);
      res.status(204).send();
    } else {
      res.status(404).json('Author not found.');
    }
  } catch (err) {
    res.status(500).json({ message: 'Some error occurred while deleting the author.', error: err.message });
  }
};

// Recipes route functions
baseController.getAllRecipes = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  try {
    const result = await mongodb.getDb().db().collection('recipes').find().toArray();
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(result);
  } catch (err) {
    console.error("Error getting recipes:", err);
    res.status(500).json({ message: 'Some error occurred while fetching the recipes.', error: err.message })
  }
};

baseController.getSingleRecipe = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json("Must use a valid recipe ID to find a recipe.");
    }
    const recipeId = new ObjectId(req.params.id);
    const result = await mongodb.getDb().db().collection('recipes').findOne({ _id: recipeId });
    if (!result) {
      return res.status(404).json('Recipe not found.');
    }
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(result);
  } catch (err) {
    console.error("Error getting recipe:", err);
    res.status(500).json({ message: 'Some error occurred while fetching the recipes.', error: err.message });
  }
};

baseController.addRecipe = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  try {
    if (!ObjectId.isValid(req.body.authorId)) {
      return res.status(400).json('Invalid Author ID format.');
    }
    const authorId = new ObjectId(req.body.authorId);
    const recipe = {
      name: req.body.name,
      recipeRating: req.body.recipeRating,
      description: req.body.description,
      authorId: authorId,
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
      res.status(500).json({ message: 'Some error occurred while creating the recipe.' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Some error occurred while creating the recipe.', error: err.message });
  }
};

baseController.updateRecipe = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json('Must use a valid ID to update a recipe.');
    }
    if (!ObjectId.isValid(req.body.authorId)) {
      return res.status(400).json('Invalid Author ID format.');
    }
    const authorId = new ObjectId(req.body.authorId);
    const recipeId = new ObjectId(req.params.id);
    const recipe = {
      name: req.body.name,
      recipeRating: req.body.recipeRating,
      description: req.body.description,
      authorId: authorId,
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
      if (result.matchedCount === 0) {
        res.status(404).json('Recipe not found.');
      } else {
        res.status(204).send();
      }
    }
  } catch (err) {
    res.status(500).json({ message: 'Some error occurred while updating the recipe.', error: err.message });
  }
};

baseController.deleteRecipe = async (req, res, next) => {
  //#swagger.tags=['Recipes']
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json('Must use a valid ID to delete a recipe.');
    }
    const recipeId = new ObjectId(req.params.id);
    const result = await mongodb.getDb().db().collection('recipes').deleteOne({ _id: recipeId });
    if (result.deletedCount > 0) {
      console.log(`Deleted ${result.deletedCount} recipe.`);
      res.status(204).send();
    } else {
      res.status(404).json('Recipe not found.');
    }
  } catch (err) {
    res.status(500).json({ message: 'Some error occurred while deleting the recipe.', error: err.message });
  }
};

module.exports = baseController;