import {useState} from "react";
import type {FormType} from "../../lib/types.ts";
import Header from "./Header.tsx";
import Footer from "./Footer";
import LoginForm from "./login/LoginForm.tsx";
import RegisterForm from "./register/RegisterForm.tsx";
import LeftSection from "./LeftSection.tsx";
import ForgotPasswordForm from "./forgotPassword/ForgotPasswordForm.tsx";

const Login = () => {

  const [form, setForm] = useState<FormType>(0);

  return (
    <main className="w-100 h-100">
      <div className="auth-page w-100 h-100 d-flex justify-content-center align-items-center">
        <div className="auth-card">
          <Header/>
          <div className="row content">
            <LeftSection/>
            {form === 0 && <LoginForm setForm={setForm}/>}
            {form === 1 && <RegisterForm setForm={setForm}/>}
            {form === 2 && <ForgotPasswordForm setForm={setForm}/>}
          </div>
          <Footer/>
        </div>
      </div>
    </main>
  )
}

export default Login;