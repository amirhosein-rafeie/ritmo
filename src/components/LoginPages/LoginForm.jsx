import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

// آیکون‌ها
import topIcon from "../../assets/SymbolFrame.png";
import userIcon from "../../assets/Mailin.png";
import lockIcon from "../../assets/Eyedisin.png";
import appleIcon from "../../assets/Applecw.png";
import facebookIcon from "../../assets/Facecw.png";
import googleIcon from "../../assets/Windowcw.png";

const validationSchema = Yup.object({
  username: Yup.string().required("نام کاربری الزامی است"),
  password: Yup.string().required("رمز عبور الزامی است"),
});

function LoginForm() {
  const handleSubmit = (values) => {
    console.log(" Form Submitted:", values);
  };

  return (
    <div className="relative w-[380px] rounded-[22px] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)]">
      <div
        className="absolute inset-0 rounded-[22px] pointer-events-none"
        style={{
          background: `
      radial-gradient(circle at top left, rgba(67,83,255,0.25) 0%, transparent 55%),
      radial-gradient(circle at top right, rgba(255,80,180,0.25) 0%, transparent 55%)
    `,
          maskImage: "linear-gradient(to bottom, black 0%, transparent 50%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, transparent 50%)",
        }}
      ></div>

      <div className="relative z-10 p-8 text-center">
        <img
          src={topIcon}
          alt="Logo"
          className="w-10h-14 mx-auto mb-4 select-none"
        />
        <h2 className="text-lg font-semibold mb-1">به ریتمو خوش آمدید</h2>
        <p className="text-sm text-gray-400 mb-6">
          لطفاً ایمیل خود را وارد کنید.
        </p>

        <div className="flex mb-6 rounded-lg overflow-hidden border border-[rgba(255,255,255,0.1)]">
          <button className="w-1/2 py-2 bg-white text-pink-600 font-semibold">
            ورود
          </button>
          <button className="w-1/2 py-2 bg-whitehover:bg-[rgba(255,255,255,0.05)] transition">
            ثبت نام
          </button>
        </div>

        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form className="flex flex-col">
              <div className="relative mb-4">
                <img
                  src={userIcon}
                  alt="user"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-70"
                />
                <Field
                  name="username"
                  placeholder="ایمیل / نام کاربری"
                  className="w-full pr-9 pl-3 py-2.5 text-sm text-white placeholder-gray-400 rounded-md bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] focus:border-[#6574ff] outline-none transition-all"
                />
                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-[#ff6b6b] text-xs mt-1 text-right"
                />
              </div>

              <div className="relative mb-4">
                <img
                  src={lockIcon}
                  alt="lock"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-70"
                />
                <Field
                  type="password"
                  name="password"
                  placeholder="رمز عبور"
                  className="w-full pr-9 pl-3 py-2.5 text-sm text-white placeholder-gray-400 rounded-md bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] focus:border-[#6574ff] outline-none transition-all"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-[#ff6b6b] text-xs mt-1 text-right"
                />
              </div>

              <div className="text-left mb-5">
                <a
                  href="#"
                  className="text-xs text-gray-400 hover:text-white transition"
                >
                  فراموشی رمز عبور
                </a>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
              >
                ورود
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
          <img
            src={appleIcon}
            alt="apple"
            className="w-6 h-6 opacity-90 cursor-pointer hover:scale-110 transition-transform"
          />
          <img
            src={facebookIcon}
            alt="facebook"
            className="w-6 h-6 opacity-90 cursor-pointer hover:scale-110 transition-transform"
          />
          <img
            src={googleIcon}
            alt="google"
            className="w-6 h-6 opacity-90 cursor-pointer hover:scale-110 transition-transform"
          />
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
