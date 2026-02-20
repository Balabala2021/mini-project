// import React from "react";
import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";

import "./Authcard.css";

const AuthInput = ({
  label,
  type = "text",
  placeholder,
  name,
  register,
  error,
  rules,
  leftIcon,
  showToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password" && showToggle
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="auth-input">
      <label className="mb-2">{label}</label>

      <div className="input-wrapper">
        {leftIcon && <span className="left-icon">{leftIcon}</span>}

        <input
          type={inputType}
          placeholder={placeholder}
          {...register(name, rules)}
        />

        {showToggle && (
          <span
            className="right-icon"
            onClick={() => setShowPassword(!showPassword)}
            style={{ cursor: "pointer" }}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </span>
        )}
      </div>

      {error && <p className="error flex justify-start ms-2">{error}</p>}
    </div>
  );
};

export default AuthInput;
