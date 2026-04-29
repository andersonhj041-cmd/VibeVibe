import { FILTERS } from '../utils/constants.js';
import TodoItem from './TodoItem.jsx';
import styles from './TodoList.module.css';

function TodoList({ todos, onToggle, onDelete, onEdit, searchQuery, filter }) {
  if (todos.length === 0) {
    let message = '添加你的第一条待办吧';
    let icon = '📝';

    if (searchQuery) {
      message = '未找到匹配项';
      icon = '🔍';
    } else if (filter === FILTERS.COMPLETED) {
      message = '没有已完成的待办';
      icon = '✨';
    } else if (filter === FILTERS.ACTIVE) {
      message = '所有待办都已完成！';
      icon = '🎉';
    }

    return (
      <div className={styles.empty} id="empty-state">
        <span className={styles.emptyIcon}>{icon}</span>
        <p className={styles.emptyText}>{message}</p>
      </div>
    );
  }

  return (
    <div className={styles.list} id="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TodoList;
