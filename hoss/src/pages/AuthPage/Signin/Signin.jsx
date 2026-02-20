import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import AuthLayout from "../../../components/AuthCard/AuthLayout";
import registerbackground from "../../../assets/auth/signup.png";
import AuthCard from "../../../components/AuthCard/AuthCard";
import AuthInput from "../../../components/AuthCard/AuthInput";
import AuthForm from "../../../components/AuthCard/AuthForm";
import AuthButton from "../../../components/AuthCard/AuthButton";

function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      const userData = {
        name: data.name,
        email: data.email,
        hospitalName: data.hospital,
        designation: data.designation,
        mobile: data.mobile,
        password: data.password,
        agreeTerms: data.terms,
      };
      const result = await registerUser(userData);
      toast.success("Registration successful! Please log in.");
      console.log("Registration successful:", result);
      navigate("/");
    } catch (error) {
      toast.error(
        error.response.data.message || "Registration failed. Please try again.",
      );
      console.error("Registration failed:", error.response.data.message);
    }
  };

  return (
    <AuthLayout
      background={registerbackground}
      leftTitle="Building Better Smiles Through Data"
      leftDescription="Join the Cleft Registry to contribute to a secure, centralized platform that supports cleft care, research, and long-term patient outcomes."
    >
      <AuthCard title="Sign Up">
        <AuthForm onSubmit={handleSubmit(onSubmit)}>
          <AuthInput
            label={
              <>
                Name <span style={{ color: "red" }}>*</span>
              </>
            }
            placeholder="Name"
            name="name"
            register={register}
            rules={{ required: "Name is required" }}
            error={errors.name?.message}
          />
          <AuthInput
            label={
              <>
                Email <span style={{ color: "red" }}>*</span>
              </>
            }
            type="email"
            placeholder="Your Mail"
            name="email"
            register={register}
            rules={{ required: "Email is required" }}
            error={errors.email?.message}
          />
          <AuthInput
            label={
              <>
                Hospital Name <span style={{ color: "red" }}>*</span>
              </>
            }
            placeholder="Hospital Name"
            name="hospital"
            register={register}
            rules={{ required: "Hospital name is required" }}
            error={errors.hospital?.message}
          />
          <AuthInput
            label={
              <>
                Doctor Designation <span style={{ color: "red" }}>*</span>
              </>
            }
            placeholder="Doctor Designation"
            name="designation"
            register={register}
            rules={{ required: "Designation is required" }}
            error={errors.designation?.message}
          />
          <AuthInput
            label={
              <>
                Mobile Number <span style={{ color: "red" }}>*</span>
              </>
            }
            placeholder="Mobile Number"
            name="mobile"
            register={register}
            rules={{
              required: "Mobile number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Mobile number must be exactly 10 digits",
              },
            }}
            error={errors.mobile?.message}
          />
          <AuthInput
            label={
              <>
                Password <span style={{ color: "red" }}>*</span>
              </>
            }
            type="password"
            placeholder="Enter your password"
            name="password"
            register={register}
            rules={{ required: "Password is required" }}
            error={errors.password?.message}
            showToggle={true}
          />
          <AuthInput
            label={
              <>
                Confirm Password <span style={{ color: "red" }}>*</span>
              </>
            }
            type="password"
            placeholder="Confirm your password"
            name="confirmPassword"
            register={register}
            rules={{ required: "Confirm password is required" }}
            error={errors.confirmPassword?.message}
            showToggle={true}
          />
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                {...register("terms", {
                  required: "You must agree to the terms and conditions",
                })}
                className="w-4 h-4"
              />

              <span className="">Agree Terms and Condition</span>
            </div>

            {errors.terms && (
              <p className="text-red-500 text-[1] mt-1">
                {errors.terms.message}
              </p>
            )}
          </div>
          <AuthButton text="Create Account" />
        </AuthForm>
      </AuthCard>
    </AuthLayout>
  );
}
export default Register;
