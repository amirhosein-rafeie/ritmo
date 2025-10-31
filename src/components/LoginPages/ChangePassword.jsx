import React, { useState } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  Snackbar,
  Slide,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  ArrowBackIosNewRounded,
  Close,
  CheckCircle,
} from "@mui/icons-material";
import MuiAlert from "@mui/material/Alert";
import { styled } from "@mui/material/styles";
import topIcon from "../../assets/SymbolFrame.png";

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

// ✅ Snackbar با بک‌گراند تیره و آیکون بالا چپ
const CustomAlert = styled(MuiAlert)(() => ({
  position: "relative",
  backgroundColor: "#18191D59",
  color: "#fff",
  borderRadius: "12px",
  fontSize: "14px",
  fontWeight: 500,
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "none",
  border: "1px solid rgba(255,255,255,0.15)",
  backdropFilter: "blur(10px)",
  padding: "16px 20px",
  minWidth: "340px",
  textAlign: "center",
  gap: "8px",
}));

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    "& fieldset": { borderColor: "rgba(255,255,255,0.15)" },
    "&:hover fieldset": { borderColor: "#6574ff" },
    "&.Mui-focused fieldset": { borderColor: "#6574ff" },
  },
  "& input": {
    color: "white",
    textAlign: "center",
    direction: "rtl",
  },
  "& .MuiFormHelperText-root": { color: "#ff6b6b" },
};

const ChangePassword = ({ goBack, goToLogin }) => {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleSubmit = () => {
    setSnackbarOpen(true);
    setTimeout(() => goToLogin(), 3500);
  };

  const handleSnackbarClose = (_, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  return (
    <>
      {/* ✅ Snackbar اصلاح‌شده با دکمه بستن بالا چپ */}
      <Snackbar
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        TransitionComponent={SlideTransition}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        autoHideDuration={4000}
      >
        <CustomAlert
          severity="success"
          variant="filled"
          icon={<CheckCircle sx={{ color: "#5eff8d", fontSize: 22 }} />}
        >
          {/* دکمه بستن بالا سمت چپ */}
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={handleSnackbarClose}
            sx={{
              position: "absolute",
              top: 6,
              left: 6,
              color: "#fff",
              opacity: 0.8,
            }}
          >
            <Close fontSize="small" />
          </IconButton>

          <div className="flex flex-col text-sm text-white leading-relaxed text-center">
            رمز عبور جدید شما با موفقیت تغییر کرد.
            <br />
            در حال بازگشت به صفحه ورود...
          </div>
        </CustomAlert>
      </Snackbar>

      {/* فرم تغییر رمز */}
      <div className="relative w-[380px] rounded-[22px] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)] bg-gradient-to-b from-[rgba(67,83,255,0.15)] to-[rgba(255,80,180,0.15)] backdrop-blur-lg p-8 text-center">
        {/* فلش بازگشت بالا چپ */}
        <div className="absolute top-4 left-4">
          <div
            onClick={goBack}
            className="cursor-pointer w-9 h-9 flex items-center justify-center border border-[rgba(255,255,255,0.3)] rounded-lg text-gray-300 hover:text-white hover:border-white transition-all"
          >
            <ArrowBackIosNewRounded fontSize="small" />
          </div>
        </div>

        <img
          src={topIcon}
          alt="Logo"
          className="w-15 h-11 mx-auto mb-4 select-none"
        />

        <h2 className="text-lg font-semibold mb-2">تغییر رمز عبور</h2>
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          رمز عبور جدید خود را وارد کنید.
        </p>

        {/* فیلد رمز جدید */}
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

        {/* فیلد تکرار رمز */}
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
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  edge="end"
                  sx={{
                    color: "rgba(255,255,255,0.6)",
                    position: "absolute",
                    left: "5px",
                  }}
                >
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <button
          type="button"
          onClick={handleSubmit}
          className="cursor-pointer w-full mt-5 py-2.5 rounded-md font-semibold text-sm text-white bg-gradient-to-r from-[#ff356a] to-[#ff527f] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(255,82,130,0.35)]"
        >
          تأیید رمز جدید
        </button>
      </div>
    </>
  );
};

export default ChangePassword;
