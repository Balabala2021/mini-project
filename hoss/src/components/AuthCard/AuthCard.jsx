import React from "react";
import CustomText from "../../styles/CustomText";

const AuthCard = ({ title, subtitle, children }) => {
  return (
    <div className="login-card">
      <div className="text-light ">{subtitle}</div>
      {/* <h3 className="text-xs">{title}</h3> */}
      <div style={{ marginTop: "17px" }}>
        <CustomText
          as="div"
          size="3xl" // 42px
          weight="bold" // 700
          family="primary" // Inter
          lineHeight="100%"
          letterSpacing="0%"
        >
          {title}
        </CustomText>
      </div>
      <div style={{ marginTop: "30px" }}>{children}</div>
    </div>
  );
};

export default AuthCard;
