import logo from "../../assets/logo.png";
import LoginForm from "../../componentes/LoginForm/LoginForm";

export default function Login() {
  return (
    <>
      <div className="flex min-h-screem bg-gray-100">
        <div className=" hiden md:flex w-1/2 bg-gray-200 flex-col item-center justify-center p-8">
          <img src={logo} alt="clinica médica" className="mb-6" />
        </div>

        <div className="flex w-full md:w-1/2 items-center justify-center p-8">
          <LoginForm/>
        </div>
      </div>
    </>
  );
}
