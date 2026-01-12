import { Router } from "express";
import { addAuthor, deleteAuthor, getAllauthors, getAuthorById, updateAuthor } from "../controllers/authors";
import { authorIdRules, createAuthorRules, updateAuthorRules } from "../validation-rules/aurthor.validation";
import { asyncHandler } from "../middleware/asyncHandler";


const authorRouter = Router();

authorRouter.get("/", asyncHandler(getAllauthors));

authorRouter.get("/:id",authorIdRules, asyncHandler(getAuthorById));

authorRouter.post("/",createAuthorRules,asyncHandler(addAuthor));

authorRouter.put("/:id",updateAuthorRules, asyncHandler(updateAuthor));

authorRouter.delete("/:id",authorIdRules,asyncHandler(deleteAuthor));


export default authorRouter;