const express = require('express');
const app = express();
const PORT = 3000;

// Middleware: parse JSON request bodies
app.use(express.json());

// In-memory storage using arrays and objects
let users = [
  { id: 1, username: 'rana', name: 'Rana Salah' },
  { id: 2, username: 'ali', name: 'Ali Ahmed' },
  { id: 3, username: 'sara', name: 'Sara Mohamed' }
];
let posts = [
  { id: 1, userId: 1, content: 'Hello Mini-Twitter!', likes: 2, createdAt: new Date().toISOString() },
  { id: 2, userId: 2, content: 'Learning Node.js and Express.', likes: 0, createdAt: new Date().toISOString() }
];
let nextPostId = 3;

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Mini-Twitter API', documentation: 'See README.md for API documentation' });
});

// GET all posts
app.get('/posts', (req, res) => res.json(posts));

// GET one post by ID
app.get('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

// POST create a post
app.post('/posts', (req, res) => {
  const { userId, content } = req.body;
  if (!userId || typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ error: 'userId and non-empty content are required' });
  }
  const user = users.find(u => u.id === Number(userId));
  if (!user) return res.status(404).json({ error: 'User not found' });
  const post = { id: nextPostId++, userId: Number(userId), content: content.trim(), likes: 0, createdAt: new Date().toISOString() };
  posts.push(post);
  res.status(201).json(post);
});

// PUT update post content
app.put('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const { content } = req.body;
  if (typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ error: 'Non-empty content is required' });
  }
  post.content = content.trim();
  res.json(post);
});

// DELETE a post
app.delete('/posts/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Post not found' });
  const deletedPost = posts.splice(index, 1)[0];
  res.json({ message: 'Post deleted successfully', post: deletedPost });
});

// POST like a post
app.post('/posts/:id/like', (req, res) => {
  const post = posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  post.likes++;
  res.json({ message: 'Post liked', post });
});

// GET all users
app.get('/users', (req, res) => res.json(users));

// GET one user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Handle invalid routes
app.use((req, res) => res.status(404).json({ error: 'Endpoint not found' }));

app.listen(PORT, () => console.log(`Mini-Twitter API running at http://localhost:${PORT}`));
