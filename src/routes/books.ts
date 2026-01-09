import { Router } from "express";

import { getAllBooks, getBookById, addBook, updateBook, deleteBook } from "../controllers/books";
import { param } from "express-validator";
import { bookIdRules, createBookRules, updateBookRules } from "../middleware/book.validation";
import { validate } from "../middleware/validate";

const bookRouter = Router();

bookRouter.get("/", getAllBooks);

bookRouter.get("/:id",
    bookIdRules,
    validate,
    getBookById);

bookRouter.post("/",
    createBookRules,
    validate,
    addBook);

bookRouter.put("/:id",
    updateBookRules,
    validate,
    updateBook);

bookRouter.delete("/:id",
    bookIdRules,
    validate,
    deleteBook);


export default bookRouter;