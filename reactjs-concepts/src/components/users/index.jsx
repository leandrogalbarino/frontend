import { useEffect, useState } from 'react';
import styles from './styles.module.css';

export default function Users() {
  const [usersList, setUsersLists] = useState([]);
  const [pending, setPending] = useState(false);

  useEffect(() => {
  }, []);

  const fetchAllUsers = async () => {
    try {
      setPending(true);
      let apiResponse = await fetch('https://dummyjson.com/users', {
        method: 'GET',
      });
      const result = await apiResponse.json();
      setTimeout(() => {
        if (result?.users) {
          setUsersLists(result.users);
        } else {
          setUsersLists([]);
        }
        setPending(false);
      }, 1000);

      console.log(result.users);
    } catch (error) {
      console.log(error);
    }
  };

  const renderList = () =>
    usersList.map((user) => (
      <li
        key={user?.id}
        style={{
          border: '1px solid black',
          listStyle: 'none',
          margin: '10px',
          padding: '10px',
          textAlign: 'left',
        }}
      >
        <p>Username: {user?.username}</p>
        <p>
          Nome: {`${user?.firstName} ${user?.maidenName} ${user?.lastName}`}
        </p>
        <p>Email: {user?.email}</p>
      </li>
    ));

  if (pending) return <h2>Buscando Usuários...</h2>;

  return (
    <div>
      <h1 className={styles.title}>Lista de Usuários</h1>
      <button onClick={fetchAllUsers}>Buscar todos os usuários</button>
      <ul>
        {usersList && usersList.length > 0 ? (
          renderList()
        ) : (
          <p>Nenhum usuário encontrado</p>
        )}
      </ul>
    </div>
  );
}
