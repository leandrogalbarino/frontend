import { useState } from 'react';
import { HashRouter, Link } from 'react-router-dom';
import ToggleTheme from '../ToggleTheme';
import menu from './images/menu.png';
import close from './images/close.png';

const links = [
  {
    label: 'Registrar',
    link: '/register',
  },
  {
    label: 'Login',
    link: '/login',
  },
  {
    label: 'generos',
    link: '/generos'
  }
];

function NavMobile() {
  const [hamburger, setHamburger] = useState(false);
  const toggleHamburger = () => {
    setHamburger((currentState) => !currentState);
  };

  return (
    <nav className="sm:hidden flex items-center gap-1">
      <ToggleTheme
        extraClasses={hamburger ? 'opacity:0 invisible' : 'opacity-100 visible'}
      />
      <button
        onClick={toggleHamburger}
        className={`text-3xl 
          transition-transform  duration-300 ease-in-out transform
          ${hamburger ? '-translate-x-44' : null}`}
      >
        <img src={hamburger ? close : menu} />
      </button>

      <div
        className={`flex flex-col items-center fixed top-12 right-0 w-52 h-dvh bg-indigo-500/70 gap-2 pt-1 transition-transform duration-300 ease-in-out transform capitalize
          ${hamburger ? 'translate-x-0' : 'translate-x-full'}
0        `}
      >
        {links.map((item, index) => (
          <Link to={item.link} key={`${item.label}-${index}`}>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default NavMobile;
