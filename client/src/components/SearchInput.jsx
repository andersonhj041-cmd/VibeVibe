import { useRef, useEffect, useCallback } from 'react';
import styles from './SearchInput.module.css';

function SearchInput({ value, onChange }) {
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  const handleChange = useCallback(
    (e) => {
      const val = e.target.value;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        onChange(val);
      }, 100); // 100ms debounce per PRD 3.4
    },
    [onChange]
  );

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <input
        ref={inputRef}
        id="search-input"
        className={styles.input}
        type="text"
        placeholder="搜索待办..."
        defaultValue={value}
        onChange={handleChange}
      />
      <span className={styles.icon}>🔍</span>
      {value && (
        <button
          className={styles.clear}
          onClick={() => {
            if (inputRef.current) inputRef.current.value = '';
            onChange('');
          }}
          aria-label="清空搜索"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchInput;
