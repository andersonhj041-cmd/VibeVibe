import { useState, useMemo } from 'react';
import { useTodos } from '../hooks/useTodos.js';
import { FILTERS } from '../utils/constants.js';
import Header from './Header.jsx';
import TodoInput from './TodoInput.jsx';
import TodoList from './TodoList.jsx';
import Footer from './Footer.jsx';
import Toast from './Toast.jsx';
import styles from './App.module.css';

function App() {
  const {
    todos,
    loading,
    error,
    addTodo,
    toggleTodo,
    removeTodo,
    editTodo,
    clearError,
  } = useTodos();

  const [filter, setFilter] = useState(FILTERS.ALL);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === FILTERS.ACTIVE && todo.completed) return false;
      if (filter === FILTERS.COMPLETED && !todo.completed) return false;
      if (searchQuery) {
        return todo.text.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
  }, [todos, filter, searchQuery]);

  const activeCount = useMemo(() => {
    return todos.filter((t) => !t.completed).length;
  }, [todos]);

  if (loading) {
    return (
      <div className={styles.app}>
        <div className={styles.loading}>
          <span className={styles.loadingDot} />
          加载中...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <TodoInput onSubmit={addTodo} />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={removeTodo}
        onEdit={editTodo}
        searchQuery={searchQuery}
        filter={filter}
      />
      <Footer
        activeCount={activeCount}
        filter={filter}
        onFilterChange={setFilter}
        totalCount={todos.length}
      />
      {error && <Toast message={error} onClose={clearError} />}
    </div>
  );
}

export default App;
