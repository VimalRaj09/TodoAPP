const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { validateCredentials, validateTask } = require('./auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage
const users = {};
const tasks = {};
let taskId = 1;

// ============= AUTH ENDPOINTS =============

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  const validation = validateCredentials(username, password);
  if (!validation.valid) {
    return res.status(422).json({ error: validation.error });
  }

  if (!users[username] || users[username].password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.json({
    success: true,
    user: {
      id: users[username].id,
      username: username,
      token: 'token_' + Math.random().toString(36).substr(2, 9),
    },
  });
});

// POST /api/auth/register
app.post('/api/auth/register', (req, res) => {
  const { username, password, email } = req.body;

  const validation = validateCredentials(username, password);
  if (!validation.valid) {
    return res.status(422).json({ error: validation.error });
  }

  if (users[username]) {
    return res.status(422).json({ error: 'Username already exists' });
  }

  users[username] = {
    id: Math.random(),
    username,
    email: email || '',
    password,
  };

  res.status(201).json({
    success: true,
    user: {
      id: users[username].id,
      username: username,
      token: 'token_' + Math.random().toString(36).substr(2, 9),
    },
  });
});

// ============= TASK ENDPOINTS =============

// GET /api/tasks
app.get('/api/tasks', (req, res) => {
  const taskList = Object.values(tasks).sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
  res.json({ tasks: taskList });
});

// POST /api/tasks
app.post('/api/tasks', (req, res) => {
  const { title, description, priority } = req.body;

  const validation = validateTask(title);
  if (!validation.valid) {
    return res.status(422).json({ error: validation.error });
  }

  const id = taskId++;
  const task = {
    id,
    title,
    description: description || '',
    priority: priority || 'medium',
    completed: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  tasks[id] = task;

  res.status(201).json({
    success: true,
    task: task,
  });
});

// PUT /api/tasks/:id
app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, completed, priority } = req.body;

  if (!tasks[id]) {
    return res.status(404).json({ error: 'Task not found' });
  }

  if (title !== undefined) {
    const validation = validateTask(title);
    if (!validation.valid) {
      return res.status(422).json({ error: validation.error });
    }
    tasks[id].title = title;
  }

  if (description !== undefined) tasks[id].description = description;
  if (completed !== undefined) tasks[id].completed = completed;
  if (priority !== undefined) tasks[id].priority = priority;

  tasks[id].updated_at = new Date().toISOString();

  res.json({ success: true, task: tasks[id] });
});

// DELETE /api/tasks/:id
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;

  if (!tasks[id]) {
    return res.status(404).json({ error: 'Task not found' });
  }

  delete tasks[id];
  res.json({ success: true, message: 'Task deleted' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`✅ Todo Backend running on http://localhost:${PORT}`);
  console.log(`📝 API: http://localhost:${PORT}/api`);
});

module.exports = app;
