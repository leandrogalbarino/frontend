import { useEffect, useState } from 'react';
import BookItem from './components/bookItem';
import styles from './styles.module.css';

const initialState = {
  flagValue: true,
  countValue: 0,
};

function BookList({ name, city, bookData }) {
  const [flag, setFlag] = useState(initialState.flagValue);
  const [count, setCount] = useState(initialState.countValue);
  const [changeStyle, setChangeStyle] = useState(false);

  const handleToggleText = () => {
    setFlag(!flag);
  };
  const handleIncreaseCount = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    console.log('run only once page load');
  }, []);

  useEffect(() => {
    if (count === 10) {
      setChangeStyle(true);
    }
  }, [count]);
  console.log(changeStyle)
  return (
    <div className={styles.border}>
      <h3 className={styles.title}>Library Project</h3>

      {flag ? <h4>{`Olá ${name} da cidade ${city}`}</h4> : <h3>Hello World</h3>}
      <button onClick={handleToggleText}>Mudar flag</button>

      <div>
        <p>Count is {count}</p>
      </div>
      <button onClick={handleIncreaseCount} className={changeStyle ? styles.red : null}>+1</button>
      <ul className={styles.list}>
        {bookData.map((item, index) => (
          <BookItem key_use={`${item}-${index}`} item={item} />
        ))}
      </ul>
    </div>
  );
}

export default BookList;
