import { Router } from "express";
import { addAuthor, deleteAuthor, getAllauthors, getAuthorById, updateAuthor } from "../controllers/authors";
import { authorIdRules, createAuthorRules, updateAuthorRules } from "../validation-rules/aurthor.validation";
import { asyncHandler } from "../middleware/asyncHandler";
import { getBooksByAuthor } from "../controllers/books";

// Initialize the router
const authorRouter = Router();

// Define routes and attach controllers with validation and async handling
// Get all authors
authorRouter.get("/", asyncHandler(getAllauthors));

// Get author by ID
authorRouter.get("/:id",authorIdRules, asyncHandler(getAuthorById));

//Get books by author
authorRouter.get("/:id/books",authorIdRules,asyncHandler(getBooksByAuthor));

// Add a new author
authorRouter.post("/",createAuthorRules,asyncHandler(addAuthor));

// Update an existing author
authorRouter.put("/:id",updateAuthorRules, asyncHandler(updateAuthor));

// Delete an author
authorRouter.delete("/:id",authorIdRules,asyncHandler(deleteAuthor));


export default authorRouter;