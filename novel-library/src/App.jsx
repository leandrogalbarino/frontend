import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Header from './components/Header';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';
import SideBar from './components/SideBar';
import { ThemeContext } from './contexts/ThemeContext/ThemeContext';
import { useContext, useEffect } from 'react';

import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const htmlElement = document.documentElement;

    if (theme === 'dark') {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div
      className=" bg-white  dark:bg-gray-950 transition-colors duration-1000 ease-in
  w-screen min-h-screen grid lg:grid-cols-[150px_auto] grid-rows-[auto_1fr_auto] grid-cols-1"
    >
      <Header />
      <SideBar />
      <main className="flex row-start-2 dark:text-white text-gray-900 transition-colors duration-1000 ease-in">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
