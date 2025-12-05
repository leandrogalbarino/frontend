import { useEffect, useState } from 'react';
import CommonForm from '../commonForm';
import { registerFormElements } from '../../config';

const initialValues = {
  permission: '',
  email: '',
  username: '',
  password: '',
};

function RegisterComponent() {
  const [registerFormData, setRegisterFormData] = useState(initialValues);

  const onHandleSubmit = async (event) => {
    event.preventDefault();
    const requestBody = JSON.stringify(registerFormData)

    const apiResponse = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: requestBody
    });
    console.log(apiResponse);
    const result = await apiResponse.json();
    console.log(result);

    setRegisterFormData(initialValues);
  };

  useEffect(() => {
    setRegisterFormData(initialValues);
  }, []);

  return (
    <div>
      <h1>Register Page</h1>
      <CommonForm
        onHandleSubmit={onHandleSubmit}
        formControls={registerFormElements}
        formData={registerFormData}
        setFormData={setRegisterFormData}
        buttonText="Registrar"
      />
    </div>
  );
}

export default RegisterComponent;
