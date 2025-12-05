import { useEffect, useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  password: '',
};

function FormComponent() {
  const [formData, setFormData] = useState(initialForm);

  const handleFormMethod = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Store in database
  };

  useEffect(() => {
    setFormData(initialForm);
  }, []);

  console.log(formData);
  return (
    <div>
      <h1>Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          onChange={handleFormMethod}
          value={formData.name}
          name="name"
          id="name"
          placeholder="Nome"
        />
        <input
          onChange={handleFormMethod}
          value={formData.email}
          type="email"
          name="email"
          id="email"
          placeholder="Email"
        />
        <input
          onChange={handleFormMethod}
          value={formData.password}
          type="password"
          name="password"
          id="password"
          placeholder="Password"
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormComponent;
