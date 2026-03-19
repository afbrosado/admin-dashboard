import React, {useState} from "react";
import type {FormType} from "../../../lib/types.ts";
import Button from "../../../components/Button.tsx";
import PasswordInput from "../../../components/PasswordInput.tsx";

type RegisterFormProps = {
  setForm: React.Dispatch<React.SetStateAction<FormType>>;
}

const RegisterForm = ({setForm}: RegisterFormProps) => {

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    tAndC: false
  });

  const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value, type, checked} = e.target;
    setData({...data, [name]: type === "checkbox" ? checked: value});
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <div className="col-sm-12 col-md-6 right">
      <h2>Create Account</h2>
      <p>Start managing your dashboard</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" className="form-control" id="name" aria-describedby="name-help" name="name"
                 value={data?.name} onChange={handleDataChange}/>
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" aria-describedby="email-help" name="email"
                 value={data?.email} onChange={handleDataChange}/>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
         <PasswordInput data={data?.password} name="password" onChange={handleDataChange}/>
        </div>
        <div className="mb-2">
          <label htmlFor="password" className="form-label">Confirm Password</label>
          <input type="password" className="form-control" id="confirm-password" aria-describedby="confirm-password-help"
                 name="confirmPassword"
                 value={data?.confirmPassword} onChange={handleDataChange}/>
        </div>
        <div className="mb-4 form-check">
          <input type="checkbox" className="form-check-input" id="tAndC" name="tAndC" checked={data?.tAndC} onChange={handleDataChange}/>
          <label className="form-check-label" htmlFor="exampleCheck1">I agree to Terms & Privacy Policy</label>
        </div>
        <Button
          type="submit"
          className="btn w-100"
        >
          Create Account
        </Button>
        <div className="d-flex justify-content-center mt-3">
          <p> Already have an account?&nbsp;&nbsp;</p>
          <p className="text-btn" onClick={() => setForm(0)}>Sign in</p>
        </div>
      </form>
    </div>
  )
}

export default RegisterForm;