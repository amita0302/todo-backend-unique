// app.js
const express = require('express');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// In-memory data
let todos = [];

// Helper to get current timestamp
const nowISO = () => new Date().toISOString();

// Create a new todo
app.post('/todos', (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ message: 'Task is required' });

  const newTodo = {
    id: todos.length + 1,
    uuid: uuidv4(),
    task,
    isCompleted: false,
    createdAt: nowISO()
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Get all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Get single todo by ID
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => String(t.id) === req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// Update a todo
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => String(t.id) === req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });

  const { task, isCompleted } = req.body;
  if (task !== undefined) todo.task = task;
  if (isCompleted !== undefined) todo.isCompleted = isCompleted;
  res.json(todo);
});

// Delete a todo
app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex(t => String(t.id) === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Todo not found' });
  todos.splice(index, 1);
  res.json({ message: 'Deleted successfully' });
});

module.exports = app;
