import FilterButtons from './FilterButtons.jsx';
import styles from './Footer.module.css';

function Footer({ activeCount, filter, onFilterChange, totalCount }) {
  if (totalCount === 0) return null;

  return (
    <footer className={styles.footer} id="footer">
      <span className={styles.count}>
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>
      <FilterButtons current={filter} onChange={onFilterChange} />
    </footer>
  );
}

export default Footer;
