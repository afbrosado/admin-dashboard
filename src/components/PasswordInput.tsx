import React, {useState} from "react";

type PasswordInputProps = {
  data: string,
  name: string,
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}

const PasswordInput = ({data, name, onChange}: PasswordInputProps) => {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="position-relative">
      <input type={showPassword ? "text" : "password"} className="form-control" id="password" aria-describedby="password-help"
             name={name} value={data} onChange={onChange}/>
      <span className="show-password" onClick={() => setShowPassword(!showPassword)}>
              {!showPassword ? <i className="bi bi-eye"></i> : <i className="bi bi-eye-slash"></i>}
            </span>
    </div>
  )
}

export default PasswordInput;