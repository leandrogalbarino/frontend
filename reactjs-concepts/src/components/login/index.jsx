import { useEffect, useState } from 'react';
import { loginFormElements } from '../../config';
import CommonForm from '../commonForm';

const initialValues = {
  email: '',
  password: '',
};

function LoginComponent() {
  const [loginFormData, setLoginFormData] = useState(initialValues);

  useEffect(() => {
    setLoginFormData(initialValues);
  }, []);

  const onHandleSubmit = async (event) => {
    event.preventDefault();
    const requestBody = JSON.stringify(loginFormData);

    const apiResponse = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      body: requestBody,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const result = await apiResponse.json();
    console.log(result);
    setLoginFormData(initialValues);
  };

  return (
    <div>
      <h1>Login Page</h1>
      <CommonForm
        formControls={loginFormElements}
        formData={loginFormData}
        setFormData={setLoginFormData}
        buttonText="Fazer Login"
        onHandleSubmit={onHandleSubmit}
      />
    </div>
  );
}

export default LoginComponent;
