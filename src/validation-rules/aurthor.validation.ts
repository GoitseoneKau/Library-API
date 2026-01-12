import { body, param } from "express-validator";

export const createAuthorRules = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string"),

  body("birthYear")
    .notEmpty()
    .withMessage("Birth year is required")
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("Birth year must be a valid year"),
];

export const updateAuthorRules = [
  param("id")
    .notEmpty()
    .withMessage("Author ID is required"),

  body("name")
    .optional()
    .isString()
    .withMessage("Name must be a string"),

  body("birthYear")
    .optional()
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("Birth year must be a valid year"),
];

export const authorIdRules = [
    param("id")
    .notEmpty()
    .isInt({min:1})
    .withMessage("Author ID must be a positive integer"),
]
