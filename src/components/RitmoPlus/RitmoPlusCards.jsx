import { Box } from "@mui/material";
import { useRef, useState } from "react";
import CardPremium from "./CardPremium";
import CardFree from "./CardFree";
import FeatureGrid from "./FeatureGrid";
import {
  coloredIcons,
  premiumFeatures,
  freeFeatures,
  pricingOptions,
  featureCards,
} from "./ritmoPlusData";

const RitmoPlusCards = () => {
  const [isPremiumSelected, setIsPremiumSelected] = useState(false);
  const cardsSectionRef = useRef(null);

  const handlePremiumClick = () => {
    setIsPremiumSelected(true);
    if (cardsSectionRef.current) {
      cardsSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleFreeClick = () => {
    setIsPremiumSelected(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: "32px",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        fontFamily: "Vazirmatn",
      }}
    >
      <CardPremium
        features={premiumFeatures}
        pricingOptions={pricingOptions}
        onClick={handlePremiumClick}
      />
      <CardFree features={freeFeatures} onClick={handleFreeClick} />
      <FeatureGrid
        features={featureCards}
        coloredIcons={coloredIcons}
        isPremium={isPremiumSelected}
        sectionRef={cardsSectionRef}
      />
    </Box>
  );
};

export default RitmoPlusCards;
