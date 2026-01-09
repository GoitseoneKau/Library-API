import { Router } from "express";
import { addAuthor, deleteAuthor, getAllauthors, getAuthorById, updateAuthor } from "../controllers/authors";
import { authorIdRules, createAuthorRules, updateAuthorRules } from "../middleware/aurthor.validation";
import { validate } from "../middleware/validate";


const authorRouter = Router();

authorRouter.get("/", getAllauthors);

authorRouter.get("/:id",
    authorIdRules,
    validate, 
getAuthorById);

authorRouter.post("/",
    createAuthorRules,
    validate,
    addAuthor);

authorRouter.put("/:id",
    updateAuthorRules, 
    validate,
    updateAuthor);

authorRouter.delete("/:id",
    authorIdRules,
    validate,
    deleteAuthor);


export default authorRouter;