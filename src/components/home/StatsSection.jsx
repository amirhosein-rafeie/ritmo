import { useState, useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    first: 0,
    second: 0,
    third: 0,
    fourth: 0,
  });

  const sectionRef = useRef(null);

  const targetValues = {
    first: 10,
    second: 800,
    third: 3.5,
    fourth: 150,
  };

  const animationDuration = 3000;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCounts({
        first: Math.floor(targetValues.first * easeOutQuart),
        second: Math.floor(targetValues.second * easeOutQuart),
        third: Math.round(targetValues.third * easeOutQuart * 10) / 10,
        fourth: Math.floor(targetValues.fourth * easeOutQuart),
      });

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isVisible]);

  const formatValue = (value, type) => {
    const persianNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    const convertToPersian = (num) =>
      num.toString().replace(/[0-9]/g, (d) => persianNumbers[d]);

    switch (type) {
      case "first":
        return `+${convertToPersian(value)}M`;
      case "second":
        return `+${convertToPersian(value)}K`;
      case "third":
        return `+${convertToPersian(value)} M`;
      case "fourth":
        return `+${convertToPersian(value)}K`;
      default:
        return convertToPersian(value);
    }
  };

  const statsData = [
    { value: counts.first, label: "موسیقی و پادکست", type: "first" },
    { value: counts.second, label: "کاربر فعال", type: "second" },
    { value: counts.third, label: "ساعت محتوا شنیده‌شده", type: "third" },
    { value: counts.fourth, label: "پلی‌لیست اختصاصی", type: "fourth" },
  ];

  return (
    <Box
      ref={sectionRef}
      sx={{
        width: "100%",
        height: "150px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "32px 108px",
        background: "linear-gradient(235.27deg, #4353FF 2.95%, #ED265D 94.93%)",
        boxSizing: "border-box",
        direction: "ltr",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "24px",
        }}
      >
        {statsData.map((item, index) => (
          <Box
            key={index}
            sx={{
              width: "168px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif",
                fontWeight: 700,
                fontSize: "40px",
                lineHeight: "120%",
                textAlign: "center",
                color: "#fff",
              }}
            >
              {formatValue(item.value, item.type)}
            </Typography>

            <Typography
              sx={{
                fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif",
                fontWeight: 700,
                fontSize: "20px",
                lineHeight: "150%",
                textAlign: "center",
                color: "#fff",
                whiteSpace: item.type === "third" ? "nowrap" : "normal",
              }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default StatsSection;
