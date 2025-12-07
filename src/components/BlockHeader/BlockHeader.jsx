import styles from './BlockHeader.module.css';
import { Link } from 'react-router-dom';

const BlockHeader = ({ title, text = false, link = false }) => {
  return (
    <div className={styles.blockHeader}>
      <div className={styles.title}>{title}</div>
      <div className={styles.empty}></div>
      {text && link && (
        <>
          <div className={styles.line}></div>
          <Link to={link} className={styles.button}>
            {text}
          </Link>
        </>
      )}
    </div>
  );
};

export default BlockHeader;