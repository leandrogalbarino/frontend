import { Fragment } from 'react';
import CommonInput from '../commonInput';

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
    <form
      className="w-96 mx-auto h-[450px] p-8 bg-indigo-500 rounded-3xl dark:border-white border-gray-950 border-2 flex flex-col text-black "
      onSubmit={onHandleSubmit}
    >
      {formControls?.length > 0
        ? formControls.map((item, index) => {
            return <Fragment key={index}>{renderFormElement(item)}</Fragment>;
          })
        : null}
      <div className="w-full mt-auto bg-white hover:bg-white/75 cursor-pointer rounded-full text-center">
        <button type="submit" className="w-full h-full p-2 rounded-2xl cursor-pointer">
          {buttonText || 'Enviar  '}
        </button>
      </div>
    </form>
  );
}

export default CommonForm;
