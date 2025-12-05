import { Link } from 'react-router-dom';

function Logo() {
  return (
    <Link to="/" className="text-xl font-[Quicksand] text-white hover:text-zinc-200 hover:underline">
      NovelLibrary
    </Link>
  );
}

export default Logo;
