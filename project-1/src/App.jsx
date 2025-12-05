import { useEffect } from 'react';
import { useState } from 'react';
import classes from './styles.module.css';
import TodoItem from './components/todoItem';
import TodoDetails from './components/todoDetails';
import { Skeleton } from '@mui/material';

function App() {
  const [todoList, setTodoList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErroMessage] = useState(null);
  const [todoDetails, setTodoDetails] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const fetchTodoList = async () => {
    try {
      setLoading(true);
      const apiResponse = await fetch('https://dummyjson.com/todos', {
        method: 'GET',
      });
      const result = await apiResponse.json();
      if (result?.todos && result?.todos?.length > 0) {
        setTodoList(result?.todos);
      } else {
        setTodoList([]);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      setErroMessage('Aconteceu um erro durante a busca. Tente novamente!');
    }
  };

  const fetchDetailsOfCurrentTodo = async (getCurrentTodoId) => {
    try {
      const apiResponse = await fetch(
        `https://dummyjson.com/todos/${getCurrentTodoId}`,
        {
          method: 'GET',
        },
      );
      const result = await apiResponse.json();
      if (result) {
        setTodoDetails(result);
        setOpenDialog(true);
      } else {
        setTodoDetails(null);
        setOpenDialog(false);
      }
    } catch (error) {
      console.log(error);
      setErroMessage('Aconteceu um erro durante a busca. Tente novamente!');
    }
  };

  useEffect(() => {
    fetchTodoList();
  }, []);

  if (loading)
    return (
      <Skeleton
        variant="circular"
        width={325}
        height={325}
        sx={{
          margin: '0 auto',
          backgroundColor: '#fff',
          color: '#242424',
          fontSize: '32px',
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        Loading...
      </Skeleton>
    );

  return (
    <div className={classes.mainWrapper}>
      <h1 className={classes.headerTitle}>Todo App Using Material UI</h1>
      <div className={classes.todoListWrapper}>
        {todoList && todoList.length > 0 ? (
          todoList.map((item) => (
            <TodoItem
              fetchDetailsOfCurrentTodo={fetchDetailsOfCurrentTodo}
              todo={item}
            />
          ))
        ) : (
          <p>Don't have any quest!</p>
        )}
      </div>
      <TodoDetails
        todoDetails={todoDetails}
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
      />
    </div>
  );
}

export default App;
