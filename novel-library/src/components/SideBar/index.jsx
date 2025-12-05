import { Link } from 'react-router-dom';

const generos = [
  'murim',
  'sistema',
  'romance',
  'yaoi',
  'terror',
  'fantasy',
  'drama',
  'comedia'
];

function SideBar() {
  return (
    <div className="row-start-2 lg:flex lg:flex-col hidden text-center gap-1 p-2 border-r-2 border-indigo-500 ">
      {generos.map((item, index) => {
        return (
          <Link
            key={index}
            className="bg-indigo-500 text-white capitalize hover:underline "
            to={`/genero/${item}`}
          >
            {item}
          </Link>
        );
      })}
    </div>
  );
}

export default SideBar;
