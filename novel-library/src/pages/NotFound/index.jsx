import { Link } from 'react-router-dom';
import FatherComponent from '../../components/FatherComponent';

function NotFound() {
  return (
    <FatherComponent>
      <p className="text-xl h-full antialiased text-center py-1 flex flex-col justify-center items-center">
        <span>Página não encontrada!</span>
        <Link className="border-b-2 hover:border-indigo-500" to="/">
          Volte a página principal!
        </Link>
      </p>
    </FatherComponent>
  );
}

export default NotFound;
