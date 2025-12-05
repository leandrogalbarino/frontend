import imgDarkMode from './images/dark_mode.png';
import imgLightMode from './images/dia.png';
import { ThemeContext } from '../../../contexts/ThemeContext/ThemeContext';
import { useContext } from 'react';

function ToggleTheme({ extraClasses }) {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className={` ${extraClasses} relative hover:underline dark:bg-gray-900 bg-white rounded-full p-0.5 w-8 h-8 transition-colors duration-700 ease-out group`}
    >
      <img
        src={imgLightMode}
        className="w-full  inset-0 h-full object-cover opacity-100 dark:opacity-0 transition-opacity duration-700  absolute scale-80"
      />
      <img
        src={imgDarkMode}
        className=" w-full  inset-0 h-full object-cover dark:opacity-100 opacity-0 transition-opacity duration-700 absolute scale-80"
      />
    </button>
  );
}

export default ToggleTheme;
