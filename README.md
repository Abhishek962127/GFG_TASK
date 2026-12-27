# GFG Task – JWT Authentication & CRUD API

A backend application built using **Node.js, Express.js, MongoDB and JWT**. This project implements user registration, login with JWT authentication, and protected CRUD operations for managing books.

## 🚀 Features

- User Registration with input validation.
- User Login with email and password verification.
- JWT token generation after successful login.
- JWT authentication middleware to protect routes.
- Create, Read, Update and Delete (CRUD) operations for books.
- MongoDB database integration using Mongoose.
- Proper HTTP status codes and JSON responses.


##  Project Structure

```text
GFG_TASK/
│
├── middleware/
│   └── auth.js
│
├── model/
│   ├── db.js
│   └── book.js
│
├── routes/
│   └── routes.js
│
├── server.js
├── package.json
├── package-lock.json
├── .env
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Abhishek962127/GFG_TASK.git
```

### 2. Navigate to the project directory

```bash
cd GFG_TASK
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=8001
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_secret_key
```

Replace the MongoDB connection string and JWT secret with your own values.

### 5. Start the server

```bash
node server.js
```



##  Authentication APIs

### 1. User Registration

**Endpoint:** `POST /register`

Registers a new user.

Request Body:

```json
{
  "id": 1,
  "name": "example",
  "email": "example@gmail.com",
  "phoneno": "9876543210",
  "password": "123456"
}
```

### 2. User Login

**Endpoint:** `POST /login`

Verifies user credentials and generates a JWT token.

Request Body:

```json
{
  "email": "example@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "Token": "your_jwt_token"
}
```

## 📘 Book CRUD APIs

All Book CRUD endpoints are protected using JWT authentication.

Add the following header to every CRUD request:

```http
Authorization: Bearer your_jwt_token
```

| Operation | Method | Endpoint |
|---|---|---|
| Create Book | POST | `/api/books` |
| Get All Books | GET | `/api/books` |
| Update Book | PUT | `/api/books/:id` |
| Delete Book | DELETE | `/api/books/:id` |

### 1. Create Book

**POST** `/api/books`

Request Body:

```json
{
  "id": 1,
  "bookName": "Atomic Habits",
  "author": "James Clear"
}
```

### 2. Get All Books

**GET** `/api/books`

Returns all books stored in the database.

### 3. Update Book

**PUT** `/api/books/1`

Request Body:

```json
{
  "bookName": "The Alchemist",
  "author": "Paulo Coelho"
}
```

### 4. Delete Book

**DELETE** `/api/books/1`

Deletes a book using its ID.

##  How JWT Authentication Works

1. A user registers with their details.
2. The user logs in using their email and password.
3. The backend verifies the credentials.
4. If credentials are correct, `jwt.sign()` generates a JWT token.
5. The user sends this token in the Authorization header while accessing Book CRUD APIs.
6. Authentication middleware uses `jwt.verify()` to validate the token.
7. If the token is valid, the request is allowed; otherwise, access is denied.


## 🧪 API Testing

All APIs can be tested using [Postman](https://www.postman.com/).

For protected Book CRUD operations:

1. Register a new user.
2. Log in using registered credentials.
3. Copy the JWT token from the response.
4. Open the Authorization tab in Postman.
5. Select Bearer Token and paste the token.
6. Test Create, Read, Update and Delete operations.

