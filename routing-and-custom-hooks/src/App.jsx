import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import RecipeList from './pages/recipes';
import CommentsList from './pages/comments';
import RecipeDetails from './pages/recipesDetails';
import NotFound from './pages/notFound';
import Layout from './components/layout';
function App() {
  const navigate = useNavigate();
  return (
    <div>
      <div>
        <Link to="./recipe-list">Comment List</Link>
      </div>
      <h1>React routing, Custom hooks and more</h1>
      <button onClick={() => navigate('./home/recipe-list')}>
        Recipe-list
      </button>
      <button onClick={() => navigate('./home/comments-list')}>
        Comment-list
      </button>
      <Routes>
        <Route path="/home" element={<Layout />}>
          <Route path="recipe-list" element={<RecipeList />} />
          <Route path="comments-list" element={<CommentsList />} />
          <Route path="recipe-list/:id" element={<RecipeDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
