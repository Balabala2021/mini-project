import React from "react";
// import AuthLabel from "../../../authhh/AuthLable";

import { useForm } from "react-hook-form";

import loginbackground from "../../../assets/auth/login.png";
import AuthLayout from "../../../components/AuthCard/AuthLayout";
import AuthCard from "../../../components/AuthCard/AuthCard";
import AuthForm from "../../../components/AuthCard/AuthForm";
import AuthInput from "../../../components/AuthCard/AuthInput";
import AuthButton from "../../../components/AuthCard/AuthButton";
import { useNavigate } from "react-router-dom";
function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (e) => {
    console.log(e);
  };

  return (
    // <div
    //   style={{
    //     display: "flex",
    //     justifyContent: "center",
    //     alignItems: "center",
    //   }}
    // >
    //   <div
    //     style={{
    //       padding: "10%",
    //       width: "10%",
    //       display: "flex",

    //       justifyContent: "center",
    //       border: "2px solid black",
    //       borderRadius: "10px",
    //       flexDirection: "column",
    //     }}
    //   >
    //     <div
    //       style={{
    //         display: "flex",
    //         width: "100%",
    //         gap: "10px",
    //         justifyContent: "center",
    //         marginBottom: "50px",
    //       }}
    //     >
    //       <AuthLabel value="userName or email " />

    //       {/* <AuthInput placeHolderName="Email" /> */}
    //     </div>
    //     <div
    //       style={{
    //         display: "flex",
    //         width: "100%",
    //         gap: "10px",
    //         justifyContent: "center",
    //       }}
    //     >
    //       <AuthLabel value="passWord " />
    //       {/* <AuthInput placeHolderName="password" /> */}
    //     </div>
    //   </div>
    // </div>

    <AuthLayout
      background={loginbackground}
      leftTitle="Secure. Structured. Life-Changing Data."
      leftDescription="The Cleft Registry helps healthcare Professional collect  manage, and analyze cleft-related data to improve patient outcomes and research."
    >
      <AuthCard title="Cleft Registry" subtitle="Welcome To">
        <AuthForm onSubmit={handleSubmit(onSubmit)}>
          <AuthInput
            label="Email"
            type="email"
            placeholder="Your Email"
            name="email"
            register={register}
            error={errors.email?.message}
          />

          <AuthInput
            label="Password"
            type="password"
            placeholder="Enter your password"
            name="password"
            register={register}
            error={errors.password?.message}
            showToggle={true}
          />

          <div className="forgot" onClick={() => navigate("/forgot-password")}>
            Forgot password?
          </div>

          <AuthButton text="Login" />

          <p className="signup">
            Don’t have account?{" "}
            <span
              style={{ color: "#13161E" }}
              onClick={() => navigate("/register")}
            >
              Create new
            </span>
          </p>
        </AuthForm>
      </AuthCard>
    </AuthLayout>
  );
}

export default Login;
