import { body, param } from "express-validator";

// Validation rules for book-related endpoints
export const createBookRules = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string"),

      body("authors")
    .notEmpty()
    .withMessage("Authors is required")
    .isString()
    .withMessage("Authors must be a string"),


  body("publishedYear")
    .notEmpty()
    .withMessage("Year is required")
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("Year must be a valid number"),

];

// Validation rules for updating a book
export const updateBookRules = [
  param("id")
    .notEmpty()
    .isInt({min:1})
    .withMessage("Book ID is required"),

  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string"),

  body("publishedYear")
    .optional()
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("Year must be a valid year"),
];

// Validation rule for book ID parameter
export const bookIdRules = [
    param("id")
    .notEmpty()
    .isInt({min:1})
    .withMessage("Book ID must be a positive integer"),
]
