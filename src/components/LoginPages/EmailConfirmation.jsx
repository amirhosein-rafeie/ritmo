import React, { useRef, useState, useEffect } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import topIcon from "../../assets/SymbolFrame.png";
import { ArrowBackIosNew } from "@mui/icons-material";

const EmailConfirmation = ({ goToReset, goBack }) => {
  const inputRefs = useRef([]);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // 🔹 تایمر ۶۰ ثانیه‌ای
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleResend = () => {
    if (!canResend) return;
    setTimer(60);
    setCanResend(false);
    console.log("🔁 ارسال مجدد کد تأیید");
  };

  const handleInput = (e, index, setFieldValue) => {
    const value = e.target.value.replace(/\D/, ""); // فقط عدد
    setFieldValue(`code${index + 1}`, value);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus(); // برو خونه بعدی
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputRefs.current[index - 1].focus(); // برگرد به قبلی
    }
  };

  const validationSchema = Yup.object({
    code1: Yup.string().required(),
    code2: Yup.string().required(),
    code3: Yup.string().required(),
    code4: Yup.string().required(),
    code5: Yup.string().required(),
    code6: Yup.string().required(),
  });

  // 🔸 تبدیل ثانیه به فرمت mm:ss
  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="relative w-[380px] rounded-[22px] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)] bg-gradient-to-b from-[rgba(67,83,255,0.15)] to-[rgba(255,80,180,0.15)] backdrop-blur-lg p-8 text-center">
      {/* 🔙 فلش برگشت بالا چپ */}
      <button
        onClick={goBack}
        className="absolute top-4 left-4 flex items-center justify-center w-9 h-9 border border-[rgba(255,255,255,0.3)] rounded-lg text-gray-300 hover:text-white hover:border-white transition-all"
      >
        <ArrowBackIosNew fontSize="small" />
      </button>

      <img
        src={topIcon}
        alt="Logo"
        className="w-15 h-11 mx-auto mb-4 select-none"
      />

      <h2 className="text-lg font-semibold mb-1">تأیید ایمیل</h2>
      <p className="text-sm text-gray-400 mb-6">
        کد ۶ رقمی ارسال‌شده به ایمیل خود را وارد کنید.
      </p>

      <Formik
        initialValues={{
          code1: "",
          code2: "",
          code3: "",
          code4: "",
          code5: "",
          code6: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          const code = Object.values(values).join("");
          console.log("Verification Code:", code);
          goToReset();
        }}
      >
        {({ setFieldValue }) => (
          <Form>
            {/* 🔢 باکس‌های ورود کد */}
            <div
              className="flex justify-between gap-2 mb-6"
              style={{ direction: "ltr" }}
            >
              {[...Array(6)].map((_, i) => (
                <input
                  key={i}
                  name={`code${i + 1}`}
                  ref={(el) => (inputRefs.current[i] = el)}
                  maxLength="1"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  onChange={(e) => handleInput(e, i, setFieldValue)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className="w-10 h-12 text-center text-white text-lg font-semibold bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-md focus:border-[#6574ff] outline-none transition-all"
                  style={{ direction: "ltr" }}
                />
              ))}
            </div>

            <button
              type="submit"
              className="cursor-pointer w-full py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
            >
              تأیید کد
            </button>

            {/* 🔁 تایمر و دریافت مجدد */}
            <div className="mt-5 text-sm text-gray-400">
              کد تأیید را دریافت نکردید؟{" "}
              {!canResend ? (
                <span className="text-gray-500">{formatTime(timer)}</span>
              ) : (
                <button
                  onClick={handleResend}
                  className="text-[#ff527f] hover:underline cursor-pointer"
                >
                  دریافت دوباره
                </button>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EmailConfirmation;
