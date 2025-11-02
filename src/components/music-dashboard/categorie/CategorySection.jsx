import { Box, Typography } from "@mui/material";
import CategoryCard from "./CategoryCard";

const CategorySection = () => {
  const categories = [
    { image: "/jaz.png", text: "جاز" },
    { image: "/rock.png", text: "راک" },
    { image: "/rap.png", text: "رپ" },
    { image: "/pop.png", text: "پاپ" },
    { image: "/folk.png", text: "فولک" },
    { image: "/piano.png", text: "بی کلام" },
    { image: "/irani.png", text: "سنتی" },
    { image: "/classic.png", text: "کلاسیک" },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "30px",
        width: "100%",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Vazirmatn",
          fontSize: "20px",
          fontWeight: 700,
          color: "#fff",
          textAlign: "right",
          width: "1200px",
          maxWidth: "100%",
          paddingRight: "37px",
        }}
      >
        دسته بندی ها
      </Typography>

      <Box
        sx={{
          gap: "15px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 272px)",
          gridTemplateRows: "repeat(2, 576px)",
          justifyContent: "center",
          alignItems: "start",
          boxSizing: "border-box",
        }}
      >
        {categories.map((category, index) => (
          <CategoryCard key={index} imageSrc={category.image} text={category.text} cardIndex={index} />
        ))}
      </Box>
    </Box>
  );
};

export default CategorySection;
