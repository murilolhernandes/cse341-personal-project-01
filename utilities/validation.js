const { body, validationResult } = require('express-validator');

const authorValidation = () => {
  return [
    body('firstName')
      .trim()
      .notEmpty().withMessage("Author's first name is required.")
      .isString().withMessage("Author's first name must be a string."),
    body('lastName')
      .trim()
      .isString().withMessage("Authors's last name must be a string.")
  ]
}

const recipeValidation = () => {
  return [
    body('name')
      .trim()
      .notEmpty().withMessage('Recipe name is required.')
      .isString().withMessage('Recipe name must be a string'),
    body('recipeRating')
      .notEmpty().withMessage('Recipe rating is required.')
      .isNumeric().withMessage('Recipe rating must be a number'),
    body('description')
      .trim()
      .notEmpty().withMessage('Description is required.')
      .isString().withMessage('Description must be a string'),
    body('authorId')
      .trim()
      .notEmpty().withMessage('Recipe authorId is required.')
      .isString().withMessage('Recipe authorId must be a string'),
    body('prepTime')
      .notEmpty().withMessage('Recipe preparation time is required.')
      .isString().withMessage('Recipe preparation time must be a string'),
    body('cookTime')
      .trim()
      .notEmpty().withMessage('Recipe cooking time is required.')
      .isString().withMessage('Recipe cooking time must be a string'),
    body('serving')
      .notEmpty().withMessage('Serving is required.')
      .isNumeric().withMessage('Serving must be a number'),
    body('ingredients')
      .isArray().withMessage('Recipe ingredients must be an array')
      .notEmpty().withMessage('Recipe ingredients are required.'),
    body('steps')
      .isArray().withMessage('Recipe steps must be an array')
      .notEmpty().withMessage('Recipe steps are required.')
  ];
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  };
  const extractedErrors = [];
  errors.array().forEach(err => extractedErrors.push({ [err.path || err.param]: err.msg }));

  return res.status(422).json({
    errors: extractedErrors,
  });
};

module.exports = {
  authorValidation,
  recipeValidation,
  validate
};