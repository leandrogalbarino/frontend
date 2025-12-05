
function CommonInput({ label, onChange, name, id, value, type, placeholder }) {
  return (
    <div className="h-[50px] flex items-center justify-center w-full my-2 ">
      <label htmlFor={id} className="bg-white text-center  rounded-l-2xl h-full flex-1 flex items-center justify-center">
        {label}
      </label>
      <input
        className="flex-2 h-full outline-0 bg-white px-1 border-l-2 border-indigo-500 rounded-r-2xl"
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
