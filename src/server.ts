import express from "express";
import authorRoutes from "./routes/authors";
import bookRoutes from "./routes/books";
import  {logger}  from "./middleware/logger";
import { serverErrorHandler } from "./middleware/serverErrorHandler";
import { validateInput } from "./middleware/inputErrorHandler";
import { NotFound } from "./middleware/notFound";

const app = express();
const PORT = 3000

app.use(express.json());
app.use(logger);

app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);

app.use(serverErrorHandler);
app.use(validateInput);
app.use(NotFound);

app.listen(PORT, () => {
  console.log(`📚 Library API running on port http://localhost:${PORT}`);
});