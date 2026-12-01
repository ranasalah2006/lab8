# CSE343 Lab 8 — Mini-Twitter Backend

A small REST API built with Node.js and Express. Posts and users are stored in JavaScript arrays and objects (in-memory; they reset when the server restarts).

## Setup and run

1. Install Node.js (https://nodejs.org/).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm start`.
5. The server runs at `http://localhost:3000`.

Use Postman, Thunder Client, or curl to test the endpoints.

## API documentation

| Method | Endpoint | Description | Request body |
|---|---|---|---|
| GET | `/` | API welcome message | — |
| GET | `/posts` | List all posts | — |
| GET | `/posts/:id` | Retrieve a post by ID | — |
| POST | `/posts` | Create a post | `{ "userId": 1, "content": "Hello!" }` |
| PUT | `/posts/:id` | Update post content | `{ "content": "Updated text" }` |
| DELETE | `/posts/:id` | Delete a post | — |
| POST | `/posts/:id/like` | Like a post | — |
| GET | `/users` | List all users | — |
| GET | `/users/:id` | Retrieve a user by ID | — |

### Example responses and status codes

- `200 OK`: successful retrieval/update/like/delete.
- `201 Created`: a post was created.
- `400 Bad Request`: missing or invalid required fields.
- `404 Not Found`: post, user, or endpoint was not found.

### Sample POST `/posts`

Request JSON:
```json
{
  "userId": 1,
  "content": "My first post!"
}
```

Expected response (example; timestamp will differ):
```json
{
  "id": 3,
  "userId": 1,
  "content": "My first post!",
  "likes": 0,
  "createdAt": "2026-12-01T16:00:00.000Z"
}
```

## Testing with curl

```bash
# Get all posts
curl http://localhost:3000/posts

# Get post 1
curl http://localhost:3000/posts/1

# Create a post
curl -X POST http://localhost:3000/posts -H "Content-Type: application/json" -d '{"userId":1,"content":"Testing from curl"}'

# Update post 1
curl -X PUT http://localhost:3000/posts/1 -H "Content-Type: application/json" -d '{"content":"Updated from curl"}'

# Like post 1
curl -X POST http://localhost:3000/posts/1/like

# Delete post 2
curl -X DELETE http://localhost:3000/posts/2

# Get users
curl http://localhost:3000/users
curl http://localhost:3000/users/1
```

## Implementation notes

- `express.json()` middleware parses incoming JSON bodies.
- `req.params.id` retrieves route parameters.
- `req.body` contains the parsed request body.
- `res.json()` returns JSON data to the client.
- Arrays and objects provide temporary storage; this is not a database.
