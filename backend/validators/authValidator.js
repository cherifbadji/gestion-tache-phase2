const { body, validationResult } = require('express-validator');

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Format error response
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

const registerValidator = [
  body('nom')
    .trim()
    .notEmpty()
    .withMessage('Le nom est obligatoire')
    .isLength({ min: 2, max: 50 })
    .withMessage('Le nom doit contenir entre 2 et 50 caractères'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('L\'adresse email est obligatoire')
    .isEmail()
    .withMessage('Veuillez saisir une adresse email valide')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est obligatoire')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  validateResult,
];

const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('L\'adresse email est obligatoire')
    .isEmail()
    .withMessage('Veuillez saisir une adresse email valide')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est obligatoire'),
  validateResult,
];

module.exports = {
  registerValidator,
  loginValidator,
};
