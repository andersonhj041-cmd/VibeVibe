import SearchInput from './SearchInput.jsx';
import styles from './Header.module.css';

function Header({ searchQuery, onSearchChange }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Todos</h1>
      <p className={styles.subtitle}>3 秒记录，即时找到</p>
      <SearchInput value={searchQuery} onChange={onSearchChange} />
    </header>
  );
}

export default Header;
