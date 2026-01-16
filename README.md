# Library API

A RESTful API for managing a library's books and authors, built with Express.js and TypeScript.

## Features

- **Books Management**: Full CRUD operations for books
- **Authors Management**: Full CRUD operations for authors
- **Books by Author**: Retrieve all books written by a specific author
- **Input Validation**: Comprehensive validation using express-validator
- **Error Handling**: Centralized error handling middleware
- **Logging**: Request logging middleware
- **TypeScript**: Full TypeScript support for type safety

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Validation**: express-validator
- **Development**: nodemon, ts-node

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd library-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. For production:
   ```bash
   npm start
   ```

The server will start on `http://localhost:3000`

## API Endpoints

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get a specific book by ID |
| POST | `/books` | Create a new book |
| PUT | `/books/:id` | Update an existing book |
| DELETE | `/books/:id` | Delete a book |

### Authors

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/authors` | Get all authors |
| GET | `/authors/:id` | Get a specific author by ID |
| GET | `/authors/:id/books` | Get all books by a specific author |
| POST | `/authors` | Create a new author |
| PUT | `/authors/:id` | Update an existing author |
| DELETE | `/authors/:id` | Delete an author |

## Request/Response Examples

### Create a Book
```bash
POST /books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "publishedYear": 1925,
  "authors": [
    {
      "id": 1,
      "name": "F. Scott Fitzgerald"
    }
  ]
}
```

### Create an Author
```bash
POST /authors
Content-Type: application/json

{
  "name": "F. Scott Fitzgerald",
  "bio": "American novelist and short story writer"
}
```

## Project Structure

```
src/
├── controllers/          # Request handlers
│   ├── authors.ts
│   ├── books.ts
│   └── errorHandler.ts
├── middleware/           # Custom middleware
│   ├── asyncHandler.ts
│   ├── inputErrorHandler.ts
│   ├── logger.ts
│   ├── notFound.ts
│   └── serverErrorHandler.ts
├── models/               # Data models
│   ├── author.ts
│   └── book.ts
├── routes/               # Route definitions
│   ├── authors.ts
│   └── books.ts
├── validation-rules/     # Validation rules
│   ├── author.validation.ts
│   └── book.validation.ts
└── server.ts             # Application entry point
```

## Validation Rules

The API uses express-validator for input validation:

- **Books**: Title and published year are required, authors array must be valid
- **Authors**: Name is required, bio is optional
- **IDs**: Must be valid integers

## Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Validation errors
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server errors

Error responses include detailed messages for debugging.

## Development

- **TypeScript**: All code is written in TypeScript for better type safety
- **Hot Reload**: Development server uses nodemon for automatic restarts
- **Logging**: All requests are logged with timestamps

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC
