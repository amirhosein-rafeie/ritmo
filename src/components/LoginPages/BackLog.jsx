import React, { useState } from "react";
import Logo from "../../assets/Logo.png";
import LoginForm from "./LoginForm";
import ForgotPassword from "./ForgotPassword";
import EmailConfirmation from "./EmailConfirmation";
import ChangePassword from "./ChangePassword";

function BackLog() {
  const [step, setStep] = useState("login"); // login | forgot | verify | reset

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050509] text-white font-sans">
      <div className="absolute inset-0 bg-[#050509]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,120,200,0.15)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(67,83,255,0.18)_0%,transparent_75%)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={Logo}
          alt="Background Logo"
          className="w-[90%] max-w-[900px] object-contain select-none"
        />
      </div>

      <div className="relative z-10 flex items-center justify-center w-full">
        {step === "login" && <LoginForm goToForgot={() => setStep("forgot")} />}
        {step === "forgot" && (
          <ForgotPassword
            goToVerify={() => setStep("verify")}
            goBack={() => setStep("login")}
          />
        )}
        {step === "verify" && (
          <EmailConfirmation
            goToReset={() => setStep("reset")}
            goBack={() => setStep("forgot")}
          />
        )}
        {step === "reset" && (
          <ChangePassword goToLogin={() => setStep("login")} />
        )}
      </div>
    </div>
  );
}

export default BackLog;
