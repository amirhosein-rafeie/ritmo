import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { TextField, InputAdornment } from "@mui/material";
import { Email, ArrowBackIosNewRounded } from "@mui/icons-material"; // 👈 فلش اینجا اضافه شد
import topIcon from "../../assets/SymbolFrame.png";

const ForgotPassword = ({ goToVerify, goBack }) => {
  const validationSchema = Yup.object({
    email: Yup.string().email("ایمیل معتبر نیست").required("ایمیل الزامی است"),
  });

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

  return (
    <div className="relative w-[380px] rounded-[22px] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)] bg-gradient-to-b from-[rgba(67,83,255,0.15)] to-[rgba(255,80,180,0.15)] backdrop-blur-lg p-8 text-center">
      {/* ✅ فلش بازگشت گوشه بالا چپ */}
      <button
        onClick={goBack}
        className="absolute top-4 left-4 w-9 h-9 flex items-center justify-center 
                   border border-[rgba(255,255,255,0.3)] rounded-lg 
                   text-gray-300 hover:text-white hover:border-white 
                   transition-all bg-[rgba(255,255,255,0.05)] backdrop-blur-sm"
      >
        <ArrowBackIosNewRounded fontSize="small" />
      </button>

      <img
        src={topIcon}
        alt="Logo"
        className="w-15 h-11 mx-auto mb-4 select-none"
      />

      <h2 className="text-lg font-semibold mb-1">بازیابی رمز عبور</h2>
      <p className="text-sm text-gray-400 mb-6">
        ایمیل خود را وارد کنید تا کد تأیید برای شما ارسال شود.
      </p>

      <Formik
        initialValues={{ email: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Send verification code to:", values.email);
          goToVerify();
        }}
      >
        {({ errors, touched, handleChange, handleBlur, values }) => (
          <Form className="flex flex-col text-right">
            <label className="text-sm text-gray-300 mb-1 pr-1">ایمیل</label>
            <TextField
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && Boolean(errors.email)}
              helperText={touched.email && errors.email}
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
              type="submit"
              className="mt-6 cursor-pointer w-full py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
            >
              ارسال کد تأیید
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ForgotPassword;
