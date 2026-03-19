import React from "react";

type ButtonProps = {
  className?: string
  type: "submit" | "button",
  onClick?: () => void,
  disabled?: boolean,
  children?: React.ReactNode,
}

const Button = ({className, type, onClick, disabled = false, children}: ButtonProps) => {
  return (
    <button className={className} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export default Button