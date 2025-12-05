import Logo from '../Logo';
import NavMobile from './NavMobile';
import NavDesktop from './NavDesktop';
import ToggleTheme from './ToggleTheme';

function Header() {
  return (
    <header
      className="bg-indigo-500 px-3 py-1 min-h-12 shadow shadow-indigo-500 
      col-span-2 
      flex items-center justify-between
      text-white
    "
    >
      <Logo/>
      <NavDesktop />
      <NavMobile />
    </header>
  );
}

export default Header;
