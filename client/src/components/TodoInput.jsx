import { useState, useRef, useCallback } from 'react';
import { MAX_TEXT_LENGTH } from '../utils/constants.js';
import styles from './TodoInput.module.css';

function TodoInput({ onSubmit }) {
  const [text, setText] = useState('');
  const [shaking, setShaking] = useState(false);
  const inputRef = useRef(null);
  const submitLock = useRef(false);

  const handleSubmit = useCallback(
    async (e) => {
      if (e.key !== 'Enter') return;

      const trimmed = text.trim();

      // Empty text → shake
      if (!trimmed) {
        setShaking(true);
        setTimeout(() => setShaking(false), 400);
        return;
      }

      // 300ms debounce to prevent double submit (PRD 3.7)
      if (submitLock.current) return;
      submitLock.current = true;
      setTimeout(() => {
        submitLock.current = false;
      }, 300);

      await onSubmit(trimmed);
      setText('');
      inputRef.current?.focus();
    },
    [text, onSubmit]
  );

  const remaining = MAX_TEXT_LENGTH - text.length;

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.inputRow} ${shaking ? styles.shaking : ''}`}
      >
        <input
          ref={inputRef}
          id="todo-input"
          className={styles.input}
          type="text"
          placeholder="添加新待办..."
          value={text}
          onChange={(e) => {
            if (e.target.value.length <= MAX_TEXT_LENGTH) {
              setText(e.target.value);
            }
          }}
          onKeyDown={handleSubmit}
          autoFocus
          maxLength={MAX_TEXT_LENGTH}
        />
        {text.length > 0 && (
          <span
            className={`${styles.counter} ${remaining <= 20 ? styles.counterWarn : ''}`}
          >
            {remaining}
          </span>
        )}
      </div>
    </div>
  );
}

export default TodoInput;
