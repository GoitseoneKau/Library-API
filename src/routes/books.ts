import { Router } from "express";

import { getAllBooks, getBookById, addBook, updateBook, deleteBook } from "../controllers/books";
import { param } from "express-validator";
import { bookIdRules, createBookRules, updateBookRules } from "../validation-rules/book.validation";

import { asyncHandler } from "../middleware/asyncHandler";

const bookRouter = Router();

bookRouter.get("/",asyncHandler(getAllBooks));

bookRouter.get("/:id",bookIdRules,asyncHandler(getBookById));

bookRouter.post("/",createBookRules,asyncHandler(addBook));

bookRouter.put("/:id",updateBookRules,asyncHandler(updateBook));

bookRouter.delete("/:id",bookIdRules,asyncHandler(deleteBook));


export default bookRouter;