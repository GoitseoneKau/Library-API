import express from "express";
import authorRoutes from "./routes/authors";
import bookRoutes from "./routes/books";
import  {logger}  from "./middleware/logger";
import { serverErrorHandler } from "./middleware/serverErrorHandler";
import { validateInput } from "./middleware/inputErrorHandler";
import { NotFound } from "./middleware/notFound";

// Initialize Express application
const app = express();
const PORT = 3000// Define the port the server will listen on

// Middleware setup
app.use(express.json());
app.use(logger);


// Routes setup
app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);

// Error Middleware setup
app.use(serverErrorHandler);
app.use(validateInput);
app.use(NotFound);

// Start the server
app.listen(PORT, () => {
  console.log(`📚 Library API running on port http://localhost:${PORT}`);
});