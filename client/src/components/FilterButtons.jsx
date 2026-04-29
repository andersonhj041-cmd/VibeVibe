import { FILTERS } from '../utils/constants.js';
import styles from './FilterButtons.module.css';

const labels = {
  [FILTERS.ALL]: 'All',
  [FILTERS.ACTIVE]: 'Active',
  [FILTERS.COMPLETED]: 'Completed',
};

function FilterButtons({ current, onChange }) {
  return (
    <div className={styles.group} id="filter-buttons">
      {Object.values(FILTERS).map((f) => (
        <button
          key={f}
          className={`${styles.btn} ${current === f ? styles.active : ''}`}
          onClick={() => onChange(f)}
          id={`filter-${f}`}
        >
          {labels[f]}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
