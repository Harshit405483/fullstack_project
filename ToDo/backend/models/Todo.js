// backend/models/Todo.js
const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  task: { type: String, required: true },
  completed: { type: Boolean, default: false },
  dueDate: { type: Date }  // ✅ removed required: true
});

module.exports = mongoose.model('Todo', todoSchema);
