import React, {useState} from "react";
import Button from "../../../components/Button.tsx";
import type {FormType} from "../../../lib/types.ts";
import PasswordInput from "../../../components/PasswordInput.tsx";

type LoginFormProps = {
  setForm: React.Dispatch<React.SetStateAction<FormType>>;
}

const LoginForm = ({setForm}: LoginFormProps) => {

  const [data, setData] = useState({email: "", password: ""});

  const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setData({...data, [name]: value});
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <div className="col-sm-12 col-md-6 right">
      <h2>Sign in to your account</h2>
      <p>Please enter your credentials to continue</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" aria-describedby="email-help" name="email"
                 value={data?.email} onChange={handleDataChange}/>
        </div>
        <div className="mb-1">
          <label htmlFor="password" className="form-label">Password</label>
          <PasswordInput data={data?.password} onChange={handleDataChange} name="password"/>
        </div>
        <div className="d-flex justify-content-end mb-3">
          <p className="text-btn" onClick={() => setForm(2)}>Forgot password?</p>
        </div>
        <Button
          type="submit"
          className="btn w-100"
        >
          Sign in
        </Button>
        <div className="d-flex justify-content-center mt-3">
          <p>Don't have an account?&nbsp;&nbsp;</p>
          <p className="text-btn" onClick={() => setForm(1)}>Register here</p>
        </div>
      </form>
    </div>
  )
}

export default LoginForm;