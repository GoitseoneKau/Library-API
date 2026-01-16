import { Router } from "express";
import { getAllBooks, getBookById, addBook, updateBook, deleteBook  } from "../controllers/books";
import { bookIdRules, createBookRules, updateBookRules } from "../validation-rules/book.validation";
import { asyncHandler } from "../middleware/asyncHandler";

// Initialize the router
const bookRouter = Router();

// Define routes and attach controllers with validation and async handling

// Get all books
bookRouter.get("/",asyncHandler(getAllBooks));

// Get book by ID
bookRouter.get("/:id",bookIdRules,asyncHandler(getBookById));



// Add a new book
bookRouter.post("/",createBookRules,asyncHandler(addBook));

// Update an existing book
bookRouter.put("/:id",updateBookRules,asyncHandler(updateBook));

/// Delete a book
bookRouter.delete("/:id",bookIdRules,asyncHandler(deleteBook));


export default bookRouter;