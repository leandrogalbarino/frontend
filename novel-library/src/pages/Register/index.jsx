import { useState } from 'react';
import CommonForm from '../../components/commonForm';
import { registerFormElements } from '../../config/';
import FatherComponent from '../../components/FatherComponent';
import { Link } from 'react-router-dom';

const defaultRegister = {
  email: '',
  password: '',
  username: '',
  permission: '',
};

function Register() {
  const [userRegister, setUserRegister] = useState(defaultRegister);

  const onSubmit = () => {
    console.log('Registro realizado com sucesso!');
  };

  return (
    <FatherComponent classExt="flex items-center justify-center bg">
      <CommonForm
        formControls={registerFormElements}
        formData={userRegister}
        onSubmit={onSubmit}
        setFormData={setUserRegister}
      />
    </FatherComponent>
  );
}

export default Register;
