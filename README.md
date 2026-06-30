# Book Library API

A RESTful API for managing books and authors, built from scratch with Node.js, Express, and MongoDB.

## Features

- Full CRUD for Books and Authors
- Input validation with Joi
- Centralized error handling (400, 404, 409, 422)
- Referential integrity — prevents deleting an author who still has books
- Pagination and filtering on book listings

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- Joi for validation

## Project Structure

\\\
src/
+-- routes/        # URL definitions
+-- controllers/   # Request/response handling
+-- services/       # Business logic
+-- models/        # Mongoose schemas
+-- middleware/     # Validation + error handling
+-- db/             # Database connection
+-- app.js          # Entry point
\\\

## Setup

1. Clone the repo
2. Run \
pm install\
3. Create a \.env\ file:
   \\\
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/book-library
   \\\
4. Run \
pm run dev\

## API Endpoints

### Authors
| Method | Route | Description |
|--------|-------|-------------|
| GET    | /api/authors      | List all authors |
| GET    | /api/authors/:id  | Get one author |
| POST   | /api/authors      | Create author |
| PATCH  | /api/authors/:id  | Update author |
| DELETE | /api/authors/:id  | Delete author (blocked if books exist) |

### Books
| Method | Route | Description |
|--------|-------|-------------|
| GET    | /api/books        | List all books (supports ?genre= and pagination) |
| GET    | /api/books/:id    | Get one book |
| POST   | /api/books        | Create book |
| PATCH  | /api/books/:id    | Update book |
| DELETE | /api/books/:id    | Delete book |

## Design Decisions

- **Layered architecture** — routes ? controllers ? services ? models, so business logic never touches HTTP objects directly.
- **Referential integrity enforced in the service layer** — MongoDB doesn't support foreign key constraints, so the application layer checks for dependent books before allowing an author delete.
- **Joi validation runs before controllers** — invalid requests never reach business logic or the database.
