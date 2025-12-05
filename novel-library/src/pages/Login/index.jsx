import { useState } from 'react';
import CommonForm from '../../components/commonForm';
import { loginFormElements } from '../../config/';
import FatherComponent from '../../components/FatherComponent';
import { useNavigate } from 'react-router-dom';

const defaultLogin = {
  email: '',
  password: '',
};

function Login() {
  const [userLogin, setUserLogin] = useState(defaultLogin);
  const navigate = useNavigate();

  const onSubmit = (event) => {
    event.preventDefault();
    console.log('Login realizado com sucesso!');
    navigate('/');
  };

  return (
    <FatherComponent classExt="flex items-center justify-center bg">
      <CommonForm
        formControls={loginFormElements}
        formData={userLogin}
        onHandleSubmit={onSubmit}
        setFormData={setUserLogin}
      />
    </FatherComponent>
  );
}

export default Login;
