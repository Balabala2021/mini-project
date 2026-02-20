import React from "react";

const AuthButton = ({ text, type = "submit", loading = false }) => {
  return (
    <button type={type} disabled={loading}>
      {loading ? "Loading..." : text}
    </button>
  );
};

export default AuthButton;
