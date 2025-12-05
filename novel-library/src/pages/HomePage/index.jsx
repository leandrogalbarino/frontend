import FatherComponent from '../../components/FatherComponent';

function HomePage() {
  return (
    <FatherComponent>
      <div className="bg-gray-300">
        <h1>Novel Library</h1>
        <p>Todas as obras que você precisa em um só lugar!</p>
      </div>
      <div className="bg-amber-950 grid grid-cols-3 gap-2 flex-1 my-2">
        <div className="bg-amber-50 px-3 max-h-40 grid grid-cols-2">
          <div>IMG</div>
          <div>
            <h1>LOOKISM</h1>
            <p>Genero: Luta, murim,etc</p>
            <div>
              <div>cap1</div>
              <div>cap2</div>
              <div>cap3</div>
            </div>
          </div>
        </div>
      </div>
    </FatherComponent>
  );
}

export default HomePage;
