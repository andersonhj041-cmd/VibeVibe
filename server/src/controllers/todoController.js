import { v4 as uuidv4 } from 'uuid';
import db from '../db/init.js';

/* ---------- helpers ---------- */

function formatTodo(row) {
  return {
    id: row.id,
    text: row.text,
    completed: row.completed === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function validationError(res, message) {
  return res.status(400).json({
    error: { code: 'VALIDATION_ERROR', message },
  });
}

function notFound(res) {
  return res.status(404).json({
    error: { code: 'NOT_FOUND', message: 'Todo not found' },
  });
}

/* ---------- GET /api/todos ---------- */

export function getTodos(req, res) {
  const { search, filter } = req.query;

  let sql = 'SELECT * FROM todos';
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push('text LIKE ?');
    params.push(`%${search}%`);
  }

  if (filter === 'active') {
    conditions.push('completed = 0');
  } else if (filter === 'completed') {
    conditions.push('completed = 1');
  }

  if (conditions.length) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }

  sql += ' ORDER BY created_at DESC';

  const todos = db.prepare(sql).all(...params);
  res.json(todos.map(formatTodo));
}

/* ---------- POST /api/todos ---------- */

export function createTodo(req, res) {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return validationError(res, 'Text cannot be empty');
  }

  const trimmed = text.trim();
  if (trimmed.length > 200) {
    return validationError(res, 'Text cannot exceed 200 characters');
  }

  const id = uuidv4();
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO todos (id, text, completed, created_at, updated_at) VALUES (?, ?, 0, ?, ?)'
  ).run(id, trimmed, now, now);

  const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  res.status(201).json(formatTodo(todo));
}

/* ---------- PATCH /api/todos/:id ---------- */

export function updateTodo(req, res) {
  const { id } = req.params;
  const { text, completed } = req.body;

  const existing = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  if (!existing) return notFound(res);

  if (text !== undefined) {
    const trimmed = text.trim();
    if (!trimmed) return validationError(res, 'Text cannot be empty');
    if (trimmed.length > 200) return validationError(res, 'Text cannot exceed 200 characters');
  }

  const updates = [];
  const params = [];

  if (text !== undefined) {
    updates.push('text = ?');
    params.push(text.trim());
  }

  if (completed !== undefined) {
    updates.push('completed = ?');
    params.push(completed ? 1 : 0);
  }

  if (updates.length) {
    updates.push("updated_at = datetime('now')");
    params.push(id);
    db.prepare(`UPDATE todos SET ${updates.join(', ')} WHERE id = ?`).run(...params);
  }

  const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  res.json(formatTodo(todo));
}

/* ---------- DELETE /api/todos/:id ---------- */

export function deleteTodo(req, res) {
  const { id } = req.params;

  const existing = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  if (!existing) return notFound(res);

  db.prepare('DELETE FROM todos WHERE id = ?').run(id);
  res.json({ success: true });
}
