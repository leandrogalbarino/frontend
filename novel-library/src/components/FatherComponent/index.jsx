function FatherComponent({ children, classExt}) {
  return (
    <div
      className={`${classExt} my-5 mx-auto 
         xl:w-5xl w-4xl`}
    >
      {children}
    </div>
  );
}

export default FatherComponent;
