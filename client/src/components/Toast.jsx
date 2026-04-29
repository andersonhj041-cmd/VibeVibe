import styles from './Toast.module.css';

function Toast({ message, onClose }) {
  return (
    <div className={styles.toast} role="alert" id="toast">
      <span>{message}</span>
      <button className={styles.close} onClick={onClose} aria-label="关闭提示">
        ✕
      </button>
    </div>
  );
}

export default Toast;
