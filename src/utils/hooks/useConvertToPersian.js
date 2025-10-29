import { useCallback } from "react";

const useConvertToPersian = () => {
  const convertToPersian = useCallback((num) => {
    const persianNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    return num.toString().replace(/[0-9]/g, (d) => persianNumbers[d]);
  }, []);

  return convertToPersian;
};

export default useConvertToPersian;

