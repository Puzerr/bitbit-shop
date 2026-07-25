import logo from "../assets/logo.png";
import FormLogin from "../forms/FormLogin.jsx";

function Login() {
  return (
    <>
      <img
        src={logo}
        alt="logo bit-bit shop"
        className="w-xs resize-none mx-auto mt-10"
      />
      <FormLogin />
    </>
  );
}

export default Login;
