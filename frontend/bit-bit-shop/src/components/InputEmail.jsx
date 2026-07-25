function InputEmail() {
  return (
    <>
      <label htmlFor="email" className="text-primaria-500">E-mail</label>
      <input type="email" name="email" id="email" className="w-95 px-2 border-2 border-primaria-500 h-11 rounded-md"/>
    </>
  );
}

export default InputEmail;
