import React, { useState, useEffect } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import topIcon from "../../assets/SymbolFrame.png";
import appleIcon from "../../assets/Applecw.png";
import facebookIcon from "../../assets/Facecw.png";
import googleIcon from "../../assets/Windowcw.png";

import MuiAlert from "@mui/material/Alert";
import { styled } from "@mui/material/styles";

import {
  TextField,
  InputAdornment,
  IconButton,
  Fade,
  Snackbar,
  Slide,
} from "@mui/material";
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Person,
  ArrowBack,
} from "@mui/icons-material";

// ✅ Validation schema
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

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

const LoginForm = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [verifyMode, setVerifyMode] = useState(false);
  const [resetMode, setResetMode] = useState(false); // ✅ حالت جدید تغییر رمز
  const [code, setCode] = useState(["", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const savedUsername = localStorage.getItem("savedUsername") || "";

  const handleSubmit = (values) => {
    console.log("Form Submitted:", values);
    localStorage.setItem("savedUsername", values.username);
  };
  const CustomAlert = styled(MuiAlert)(({ theme }) => ({
    backgroundColor: "#1e1e2f",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    fontSize: "14px",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    boxShadow: "0 4px 15px rgba(255, 54, 100, 0.4)",
    "& .MuiAlert-icon": {
      color: "#ff4b7b",
    },
  }));
  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      background: "rgba(255,255,255,0.08)",
      color: "white",
      "& fieldset": {
        borderColor: "rgba(255,255,255,0.15)",
      },
      "&:hover fieldset": {
        borderColor: "#6574ff",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#6574ff",
      },
    },
    "& .MuiInputBase-input": { color: "white", direction: "rtl" },
    "& .MuiFormHelperText-root": { color: "#ff6b6b" },
  };

  useEffect(() => {
    if (timer > 0 && verifyMode) {
      const countdown = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(countdown);
    }
  }, [timer, verifyMode]);

  const handleCodeChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      if (value && index < 4) {
        document.getElementById(`code-${index + 1}`).focus();
      }
    }
  };

  // ✅ استیت‌های مخصوص فیلدهای تغییر رمز
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // وقتی کاربر روی "تایید رمز جدید" کلیک کرد:
  const handleNewPasswordSubmit = () => {
    // باز کردن Snackbar
    setSnackbarOpen(true);
    // بستن Snackbar و بازگشت به صفحه ورود زمانی که autoHideDuration تموم شد یا onClose صدا زده شود
    // onCloseِ Snackbar هم این کار رو انجام میده — این setTimeout صرفاً ضمیمه‌ایه تا در صورت نیاز اطمینان ایجاد کنه.
    // (عمل بازگشت در onClose هم انجام می‌شود)
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
    // وقتی اسنکبار بسته شد، به صفحه اصلی برگردون
    setResetMode(false);
    setForgotMode(false);
    setVerifyMode(false);
    setIsSignup(false);
  };

  return (
    <>
      <Snackbar
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        TransitionComponent={SlideTransition}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        autoHideDuration={2000} // ⏱ تایمر: 2.5 ثانیه
        sx={{
          bottom: "300px",
          transition: "all 0.5s ease-in-out",
          "& .MuiPaper-root": {
            background: "green",
            color: "#fff",
            backdropFilter: "blur(8px)",
            borderRadius: "12px",
            boxShadow: "0 0 10px rgba(76, 175, 80, 0.3)",
            transition: "background 1s ease-in-out",
          },
        }}
      >
        <CustomAlert
          onClose={handleSnackbarClose}
          severity="success"
          variant="filled"
          sx={{ width: "320px", justifyContent: "center" }}
        >
          رمز عبور با موفقیت تغییر کرد!
        </CustomAlert>
      </Snackbar>
      <div className="relative w-[380px] rounded-[22px] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)] bg-gradient-to-b from-[rgba(67,83,255,0.15)] to-[rgba(255,80,180,0.15)] backdrop-blur-lg">
        <div className="relative z-10 p-8 text-center">
          <img
            src={topIcon}
            alt="Logo"
            className="w-15 h-11 mx-auto mb-4 select-none"
          />

          {/* ✅ حالت تغییر رمز عبور */}
          {resetMode ? (
            <Fade in={resetMode}>
              <div>
                <h2 className="text-lg font-semibold mb-2">تغییر رمز عبور</h2>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  رمز عبور جدید خود را وارد کنید.
                </p>

                <label className="block text-sm text-gray-300 pb-2 text-right pr-1">
                  رمز عبور جدید
                </label>
                <TextField
                  fullWidth
                  size="small"
                  variant="outlined"
                  type={showNewPassword ? "text" : "password"}
                  sx={inputStyle}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowNewPassword((prev) => !prev)}
                          edge="end"
                          sx={{
                            color: "rgba(255,255,255,0.6)",
                            position: "absolute",
                            left: "5px",
                          }}
                        >
                          {showNewPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <label className="block text-sm text-gray-300 pb-2 mt-4 text-right pr-1">
                  تکرار رمز عبور جدید
                </label>
                <TextField
                  fullWidth
                  size="small"
                  variant="outlined"
                  type={showConfirmPassword ? "text" : "password"}
                  sx={inputStyle}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() =>
                            setShowConfirmPassword((prev) => !prev)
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
                />

                <button
                  type="button"
                  onClick={handleNewPasswordSubmit}
                  className="cursor-pointer w-full mt-5 py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all"
                >
                  تایید رمز جدید
                </button>

                <button
                  onClick={() => {
                    setResetMode(false);
                    setVerifyMode(true);
                  }}
                  className="cursor-pointer absolute top-5 left-7 flex items-center gap-1 text-xs text-gray-400 hover:text-white transition"
                >
                  <ArrowBack fontSize="small" />
                </button>
              </div>
            </Fade>
          ) : verifyMode ? (
            <Fade in={verifyMode}>
              <div>
                <h2 className="text-lg font-semibold mb-2"> تایید ایمیل</h2>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  کد تایید 5 رقمی که به ایمیل شما ارسال کردیم را وارد کنید.
                </p>

                <div className="flex justify-center gap-2 mb-6 flex-row-reverse">
                  {code.map((num, i) => (
                    <input
                      key={i}
                      id={`code-${i}`}
                      type="text"
                      maxLength="1"
                      value={num}
                      onChange={(e) => handleCodeChange(e.target.value, i)}
                      className="w-10 h-10 text-center rounded-md text-white text-lg bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.2)] focus:border-[#6574ff] outline-none"
                    />
                  ))}
                </div>

                <div className="flex justify-between items-center text-xs text-gray-400 mb-6">
                  <span>کد را دریافت کردید؟</span>
                  {timer > 0 ? (
                    <span>{timer} ثانیه</span>
                  ) : (
                    <button
                      className="text-pink-500 hover:text-pink-400 cursor-pointer"
                      onClick={() => setTimer(60)}
                    >
                      ارسال مجدد
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setVerifyMode(false);
                    setResetMode(true);
                  }}
                  className="cursor-pointer w-full mt-2 py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
                >
                  تأیید
                </button>

                <button
                  onClick={() => {
                    setVerifyMode(false);
                    setForgotMode(true);
                  }}
                  className="cursor-pointer absolute top-5 left-7 flex items-center gap-1 text-xs text-gray-400 hover:text-white transition"
                >
                  <ArrowBack fontSize="small" />
                </button>
              </div>
            </Fade>
          ) : forgotMode ? (
            <Fade in={forgotMode}>
              <div>
                <h2 className="text-lg font-semibold mb-2">فراموشی رمز عبور</h2>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  آدرس ایمیل خود را وارد کنید تا کد تأیید برای شما ارسال شود.
                </p>
                <label className="block text-sm text-gray-300 pb-2 text-right pr-1">
                  ایمیل
                </label>
                <TextField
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

                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(false);
                    setVerifyMode(true);
                    setTimer(60);
                  }}
                  className="cursor-pointer w-full mt-5 py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
                >
                  دریافت کد تأیید
                </button>

                <button
                  onClick={() => setForgotMode(false)}
                  className="cursor-pointer absolute top-5 left-7 flex items-center gap-1 text-xs text-gray-400 hover:text-white transition"
                >
                  <ArrowBack fontSize="small" />
                </button>
              </div>
            </Fade>
          ) : (
            // ✅ فرم اصلی ورود / ثبت‌نام
            <Fade in={!forgotMode}>
              <div>
                <h2 className="text-lg font-semibold mb-1">
                  به ریتمو خوش آمدید
                </h2>
                <p className="text-sm text-gray-400 mb-6">
                  لطفاً اطلاعات خود را وارد کنید.
                </p>

                {/* Tabs */}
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
                        <div className="flex flex-col mb-3">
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
                                  <Person
                                    sx={{ color: "rgba(255,255,255,0.7)" }}
                                  />
                                </InputAdornment>
                              ),
                            }}
                            sx={inputStyle}
                          />
                        </div>
                      )}

                      {/* Username */}
                      <div className="flex flex-col mb-3">
                        <label className="text-sm text-gray-300 mb-1 pr-1">
                          ایمیل
                        </label>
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
                                <Email
                                  sx={{ color: "rgba(255,255,255,0.7)" }}
                                />
                              </InputAdornment>
                            ),
                          }}
                          sx={inputStyle}
                        />
                      </div>

                      {/* Password */}
                      <div className="flex flex-col mb-3">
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
                                  {showPassword ? (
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

                      {!isSignup && (
                        <div className="flex justify-end mb-4 text-xs text-gray-400">
                          <button
                            type="button"
                            onClick={() => setForgotMode(true)}
                            className="hover:text-white transition cursor-pointer"
                          >
                            فراموشی رمز عبور؟
                          </button>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="cursor-pointer w-full py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
                      >
                        {isSignup ? "ثبت نام" : "ورود"}
                      </button>
                    </Form>
                  )}
                </Formik>

                {/* Social Icons */}
                <div className="flex items-center justify-center my-6">
                  <div className="flex-1 h-[1px] bg-[rgba(255,255,255,0.15)]" />
                  <span className="mx-2 text-xs text-gray-400">
                    ورود از طریق
                  </span>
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
            </Fade>
          )}
        </div>
      </div>
    </>
  );
};

export default LoginForm;
