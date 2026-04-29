import { useReducer, useCallback, useEffect, useRef } from 'react';
import * as api from '../services/api.js';

const initialState = {
  todos: [],
  loading: true,
  error: null,
};

function todosReducer(state, action) {
  switch (action.type) {
    case 'SET_TODOS':
      return { ...state, todos: action.payload, loading: false, error: null };
    case 'ADD_TODO':
      return { ...state, todos: [action.payload, ...state.todos] };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload),
      };
    case 'EDIT_TODO':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id ? { ...t, text: action.payload.text } : t
        ),
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

export function useTodos() {
  const [state, dispatch] = useReducer(todosReducer, initialState);
  const toastTimer = useRef(null);

  const showError = useCallback((message) => {
    dispatch({ type: 'SET_ERROR', payload: message });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      dispatch({ type: 'CLEAR_ERROR' });
    }, 5000);
  }, []);

  const loadTodos = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const todos = await api.fetchTodos();
      dispatch({ type: 'SET_TODOS', payload: todos });
    } catch {
      showError('加载失败，请刷新重试');
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [showError]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const addTodo = useCallback(
    async (text) => {
      try {
        const todo = await api.createTodo(text);
        dispatch({ type: 'ADD_TODO', payload: todo });
      } catch {
        showError('保存失败，请重试');
      }
    },
    [showError]
  );

  const toggleTodo = useCallback(
    async (id) => {
      const todo = state.todos.find((t) => t.id === id);
      if (!todo) return;

      // Optimistic update
      dispatch({ type: 'TOGGLE_TODO', payload: id });
      try {
        await api.updateTodo(id, { completed: !todo.completed });
      } catch {
        dispatch({ type: 'TOGGLE_TODO', payload: id }); // rollback
        showError('操作失败，请重试');
      }
    },
    [state.todos, showError]
  );

  const removeTodo = useCallback(
    async (id) => {
      const todo = state.todos.find((t) => t.id === id);
      if (!todo) return;

      dispatch({ type: 'DELETE_TODO', payload: id });
      try {
        await api.deleteTodo(id);
      } catch {
        dispatch({ type: 'ADD_TODO', payload: todo }); // rollback
        showError('删除失败，请重试');
      }
    },
    [state.todos, showError]
  );

  const editTodo = useCallback(
    async (id, text) => {
      const todo = state.todos.find((t) => t.id === id);
      if (!todo) return;

      const oldText = todo.text;
      dispatch({ type: 'EDIT_TODO', payload: { id, text } });
      try {
        await api.updateTodo(id, { text });
      } catch {
        dispatch({ type: 'EDIT_TODO', payload: { id, text: oldText } }); // rollback
        showError('编辑失败，请重试');
      }
    },
    [state.todos, showError]
  );

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  return {
    todos: state.todos,
    loading: state.loading,
    error: state.error,
    addTodo,
    toggleTodo,
    removeTodo,
    editTodo,
    clearError,
  };
}
