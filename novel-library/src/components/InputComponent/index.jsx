function Input({ value, onChange, placeholder, extraClasses, onKeyDown}) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      onKeyDown={onKeyDown}
      className={`
            pl-2 flex-1 h-full
            outline-none  ${extraClasses} `}
    />
  );
}

export default Input;
