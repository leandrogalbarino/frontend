import { useContext } from 'react';
import { GlobalContext } from '../../context';

function ContextButtonComponent() {
  const { handleChangeThemeOnButtonClick } = useContext(GlobalContext);

  return <button onClick={handleChangeThemeOnButtonClick}>Escolha o tema</button>;
}

export default ContextButtonComponent;
