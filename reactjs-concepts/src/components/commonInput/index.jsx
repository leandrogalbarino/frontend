import classes from './commonInput.module.css';

function CommonInput({ label, onChange, name, id, value, type, placeholder }) {
  return (
    <div className={classes.inputContainer}>
      <label htmlFor={id}>
        {label}
      </label>
      <input
        onChange={onChange}
        value={value}
        id={id}
        name={name}
        type={type || 'text'}
        placeholder={placeholder || 'Digite Aqui'}
      />
    </div>
  );
}

export default CommonInput;
