import { Fragment } from 'react';
import CommonInput from '../commonInput';
import classes from './commonForm.module.css';
const formTypes = {
  INPUT: 'input',
  SELECT: 'select',
  TEXTAREA: 'textarea',
};

function CommonForm({
  formControls = [],
  onHandleSubmit,
  formData,
  setFormData,
  buttonText,
}) {
  const change = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const renderInput = (item) => {
    return (
      <CommonInput
        onChange={change}
        value={formData[item.name]}
        label={item.label}
        id={item.id}
        name={item.name}
        placeholder={item.placeholder || 'Digite o valor'}
        type={item.type || null}
      />
    );
  };
  const renderCheckBox = () => {};

  const renderFormElement = (item) => {
    switch (item?.componentType) {
      case formTypes.INPUT:
        return renderInput(item);
      case formTypes.SELECT:
        return renderCheckBox(item);
      default:
        break;
    }
  };

  return (
    <form className={classes.form} onSubmit={onHandleSubmit}>
      {formControls?.length > 0
        ? formControls.map((item, index) => {
            return <Fragment key={index}>{renderFormElement(item)}</Fragment>;
          })
        : null}
      <div className={classes.button}>
        <button type="submit">{buttonText || 'Enviar  '}</button>
      </div>
    </form>
  );
}

export default CommonForm;
