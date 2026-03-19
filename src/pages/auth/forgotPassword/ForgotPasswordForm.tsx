import React, {useState} from "react";
import Button from "../../../components/Button.tsx";
import type {FormType} from "../../../lib/types.ts";

type ForgotPasswordFormProps = {
  setForm: React.Dispatch<React.SetStateAction<FormType>>;
};

const ForgotPasswordForm = ({setForm}: ForgotPasswordFormProps) => {

  const [data, setData] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
  }

  return (
    <div className="col-sm-12 col-md-6 right">
      <h2>Forgot Password</h2>
      <p>Enter your email and we'll send a reset link</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" aria-describedby="email-help" name="email"
                 value={data} onChange={e => setData(e.target.value)}/>
        </div>
        <Button
          type="submit"
          className="btn w-100"
        >
          Send Reset Link
        </Button>
      </form>
      <div className="d-flex justify-content-center mt-4">
        <p className="text-btn" onClick={() => setForm(0)}>Back to Login</p>
      </div>
    </div>
  )
};

export default ForgotPasswordForm;