import './App.css';
import BookList from './components/books';
import ContextButtonComponent from './components/context-concept/button';
import ContextTextComponent from './components/context-concept/text';
import Users from './components/users';
import UseReducerExample from './components/useReducerExample';
import FormComponent from './components/form';
import LoginComponent from './components/login';
import RegisterComponent from './components/register';
// const bookData = ['solo leveling', 'lookism', 'omnisciente reader view point'];

function App() {
  return (
    <>
      <div>
        <h1>React JS Concepts</h1>
        {/* <Users/> */}
        {/* <BookList name="Leandro" city="Santa Maria" bookData={bookData} /> */}
        {/* <ContextButtonComponent />
        <ContextTextComponent/> */}
        {/* <UseReducerExample/> */}
        {/* <FormComponent /> */}
        <div
          style={{
            display: 'flex',
            gap: '100px',
          }}
        >
          <LoginComponent />
          <RegisterComponent />
        </div>
      </div>
    </>
  );
}

export default App;
