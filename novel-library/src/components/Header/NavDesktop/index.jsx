import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import imgSearch from '../../../assets/images/lupa.png';
import ToggleTheme from '../ToggleTheme';
import Input from '../../InputComponent';

function NavDesktop() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const onChangeSearch = (event) => {
    setSearch(event.target.value);
  };

  const buttonSearch = () => {
    const searchString = search.trim() ? `search?name=${search}` : '';
    if (searchString) {
      navigate(`/${searchString}`);
      setSearch('');
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      buttonSearch();
    }
  };

  const handleSearchClick = () => {
    buttonSearch();
  };

  return (
    <nav className="hidden sm:flex flex-row items-center w-full md:max-w-lg justify-end gap-2 py-0.5">
      <ToggleTheme />

      <div className="flex p-0.5 h-8 md:flex-1 items-center text-black ">
        <button
          onClick={handleSearchClick}
          className="px-4 py-2 rounded-l-2xl rounded-xs cursor-pointer bg-white border-r transition-colors ease-in h-full"
        >
          <img
            src={imgSearch}
            alt="Ícone de pesquisa (lupa)"
            className="w-full h-full"
          />
        </button>

        <Input
          placeholder="Pesquisa"
          onChange={onChangeSearch}
          onKeyDown={handleKeyDown}
          value={search}
          extraClasses={'sm:inline-block bg-white rounded-r-2xl'}
        />
      </div>
      <Link to="/login">Log in</Link>
      <Link to="/register">Registrar</Link>
    </nav>
  );
}

export default NavDesktop;
