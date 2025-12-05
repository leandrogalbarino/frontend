import styles from './bookItem.module.css';

function ButtonComponent() {
  return <button className={styles.buttonStyle}>Click</button>;
}

function BookItem({ item, key_use }) {
  console.log(key_use)
  return (
    <li key={key_use}>
      <p>{item}</p>
      <ButtonComponent />
    </li>
  );
}

export default BookItem;
