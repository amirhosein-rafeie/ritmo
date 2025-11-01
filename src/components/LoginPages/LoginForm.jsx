import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Person,
} from "@mui/icons-material";
import topIcon from "../../assets/SymbolFrame.png";
import googleIcon from "../../assets/Windowcw.png";
import appleIcon from "../../assets/Applecw.png";
import facebookIcon from "../../assets/Facecw.png";

const validationSchema = Yup.object({
  username: Yup.string().required("ایمیل الزامی است"),
  password: Yup.string().required("رمز عبور الزامی است"),
  confirmPassword: Yup.string().when("isSignup", {
    is: true,
    then: () =>
      Yup.string()
        .required("تکرار رمز عبور الزامی است")
        .oneOf([Yup.ref("password")], "رمز عبور مطابقت ندارد"),
  }),
  name: Yup.string().when("isSignup", {
    is: true,
    then: () => Yup.string().required("نام کاربری الزامی است"),
  }),
});

const LoginForm = ({ goToForgot }) => {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const savedUsername = localStorage.getItem("savedUsername") || "";

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      background: "rgba(255,255,255,0.08)",
      color: "white",
      "& fieldset": { borderColor: "rgba(255,255,255,0.15)" },
      "&:hover fieldset": { borderColor: "#6574ff" },
      "&.Mui-focused fieldset": { borderColor: "#6574ff" },
    },
    "& .MuiInputBase-input": { color: "white", direction: "rtl" },
    "& .MuiFormHelperText-root": { color: "#ff6b6b" },
  };

  const handleSubmit = (values) => {
    console.log("Form Submitted:", values);
    localStorage.setItem("savedUsername", values.username);

    // ✅ فقط اگر رمز عبور وارد شده بود برو به صفحه مورد نظر
    if (values.password.trim() !== "") {
      navigate("/"); // مسیر مورد نظر رو اینجا بگذار
    }
  };

  return (
    <div className="relative w-[380px] rounded-[22px] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)] bg-gradient-to-b from-[rgba(67,83,255,0.15)] to-[rgba(255,80,180,0.15)] backdrop-blur-lg p-8 text-center">
      <img
        src={topIcon}
        alt="Logo"
        className="w-15 h-11 mx-auto mb-4 select-none"
      />

      <h2 className="text-lg font-semibold mb-1">به ریتمو خوش آمدید</h2>
      <p className="text-sm text-gray-400 mb-6">
        لطفاً اطلاعات خود را وارد کنید.
      </p>

      {/* دکمه های ورود و ثبت نام */}
      <div className="flex mb-6 rounded-lg overflow-hidden border border-[rgba(255,255,255,0.1)]">
        <button
          type="button"
          className={`cursor-pointer w-1/2 py-2 font-semibold rounded-lg ${
            !isSignup ? "text-pink-600 bg-white" : "text-gray-300"
          }`}
          onClick={() => setIsSignup(false)}
        >
          ورود
        </button>
        <button
          type="button"
          className={`cursor-pointer w-1/2 py-2 font-semibold rounded-lg ${
            isSignup ? "text-pink-600 bg-white" : "text-gray-300"
          }`}
          onClick={() => setIsSignup(true)}
        >
          ثبت نام
        </button>
      </div>

      {/* فرم */}
      <Formik
        enableReinitialize
        initialValues={{
          username: savedUsername,
          password: "",
          confirmPassword: "",
          name: "",
          isSignup,
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, handleChange, handleBlur, values }) => (
          <Form className="flex flex-col text-right">
            {isSignup && (
              <div className="mb-3">
                <label className="text-sm text-gray-300 mb-1 pr-1">
                  نام کاربری
                </label>
                <TextField
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.name && Boolean(errors.name)}
                  helperText={touched.name && errors.name}
                  fullWidth
                  size="small"
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person sx={{ color: "rgba(255,255,255,0.7)" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={inputStyle}
                />
              </div>
            )}

            <div className="mb-3">
              <label className="text-sm text-gray-300 mb-1 pr-1">ایمیل</label>
              <TextField
                name="username"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.username && Boolean(errors.username)}
                helperText={touched.username && errors.username}
                fullWidth
                size="small"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: "rgba(255,255,255,0.7)" }} />
                    </InputAdornment>
                  ),
                }}
                sx={inputStyle}
              />
            </div>

            <div className="mb-3">
              <label className="text-sm text-gray-300 mb-1 pr-1">
                رمز عبور
              </label>
              <TextField
                name="password"
                type={showPassword ? "text" : "password"}
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
                fullWidth
                size="small"
                variant="outlined"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{
                          color: "rgba(255,255,255,0.6)",
                          position: "absolute",
                          left: "5px",
                        }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={inputStyle}
              />
            </div>

            {isSignup && (
              <div className="mb-3">
                <label className="text-sm text-gray-300 mb-1 pr-1">
                  تکرار رمز عبور
                </label>
                <TextField
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={
                    touched.confirmPassword && Boolean(errors.confirmPassword)
                  }
                  helperText={touched.confirmPassword && errors.confirmPassword}
                  fullWidth
                  size="small"
                  variant="outlined"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          edge="end"
                          sx={{
                            color: "rgba(255,255,255,0.6)",
                            position: "absolute",
                            left: "5px",
                          }}
                        >
                          {showConfirmPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={inputStyle}
                />
              </div>
            )}

            {!isSignup && (
              <div className="flex justify-end mb-4 text-xs text-gray-400">
                <button
                  type="button"
                  onClick={goToForgot}
                  className="hover:text-white transition cursor-pointer"
                >
                  فراموشی رمز عبور؟
                </button>
              </div>
            )}

            {/* ✅ دکمه ورود / ثبت نام */}
            <button
              type="submit"
              className="cursor-pointer w-full py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
            >
              {isSignup ? "ثبت نام" : "ورود"}
            </button>
          </Form>
        )}
      </Formik>

      <div className="flex items-center justify-center my-6">
        <div className="flex-1 h-[1px] bg-[rgba(255,255,255,0.15)]" />
        <span className="mx-2 text-xs text-gray-400">ورود از طریق</span>
        <div className="flex-1 h-[1px] bg-[rgba(255,255,255,0.15)]" />
      </div>

      <div className="flex justify-center items-center gap-8 pb-2">
        {[googleIcon, appleIcon, facebookIcon].map((icon, i) => (
          <img
            key={i}
            src={icon}
            alt="social"
            className="w-6 h-6 opacity-90 cursor-pointer hover:scale-110 transition-transform"
          />
        ))}
      </div>
    </div>
  );
};

export default LoginForm;
