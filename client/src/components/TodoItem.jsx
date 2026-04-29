import { useState, useRef, useEffect, useCallback } from 'react';
import styles from './TodoItem.module.css';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [removing, setRemoving] = useState(false);
  const editRef = useRef(null);

  // Focus + select all when entering edit mode (PRD 3.6)
  useEffect(() => {
    if (editing && editRef.current) {
      editRef.current.focus();
      editRef.current.select();
    }
  }, [editing]);

  const handleDoubleClick = useCallback(() => {
    if (todo.completed) return; // don't edit completed items
    setEditText(todo.text);
    setEditing(true);
  }, [todo.text, todo.completed]);

  const handleEditKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') {
        const trimmed = editText.trim();
        if (!trimmed) {
          // Empty text → cancel (PRD 3.6)
          setEditText(todo.text);
          setEditing(false);
          return;
        }
        onEdit(todo.id, trimmed);
        setEditing(false);
      } else if (e.key === 'Escape') {
        setEditText(todo.text);
        setEditing(false);
      }
    },
    [editText, todo.id, todo.text, onEdit]
  );

  const handleDelete = useCallback(() => {
    setRemoving(true);
    setTimeout(() => {
      onDelete(todo.id);
    }, 200); // match fadeOut duration
  }, [todo.id, onDelete]);

  return (
    <div
      className={`${styles.item} ${removing ? styles.removing : ''}`}
      id={`todo-${todo.id}`}
    >
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`标记 "${todo.text}" 为${todo.completed ? '未完成' : '已完成'}`}
      />

      {editing ? (
        <input
          ref={editRef}
          className={styles.editInput}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleEditKeyDown}
          onBlur={() => {
            setEditText(todo.text);
            setEditing(false);
          }}
          maxLength={200}
        />
      ) : (
        <span
          className={`${styles.text} ${todo.completed ? styles.textCompleted : ''}`}
          onDoubleClick={handleDoubleClick}
        >
          {todo.text}
        </span>
      )}

      <button
        className={styles.deleteBtn}
        onClick={handleDelete}
        aria-label={`删除 "${todo.text}"`}
      >
        ✕
      </button>
    </div>
  );
}

export default TodoItem;
