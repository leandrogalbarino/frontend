import { useContext } from 'react';
import { GlobalContext } from '../../context';
import styles from './text.module.css';

function ContextTextComponent() {
  const { theme } = useContext(GlobalContext);

  return <h1 className={`${styles.title} ${styles[theme]}`}>Leandro Galbarino</h1>;
}

export default ContextTextComponent;
