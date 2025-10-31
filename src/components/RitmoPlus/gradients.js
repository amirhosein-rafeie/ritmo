export const featureBaseBackground =
  "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%)";

export const featurePremiumOverlays = [
  "radial-gradient(82.42% 100% at 50% 0%, rgba(255, 38, 38, 0.8) 0%, rgba(0, 0, 0, 0) 100%)",
  "radial-gradient(82.42% 100% at 50% 0%, rgba(255, 76, 0, 0.8) 0%, rgba(0, 0, 0, 0) 100%)",
  "radial-gradient(82.42% 100% at 50% 0%, rgba(255, 167, 38, 0.8) 0%, rgba(0, 0, 0, 0) 100%)",
  "radial-gradient(82.42% 100% at 50% 0%, rgba(0, 156, 7, 0.8) 0%, rgba(0, 0, 0, 0) 100%)",
  "radial-gradient(82.42% 100% at 50% 0%, rgba(41, 121, 255, 0.8) 0%, rgba(0, 0, 0, 0) 100%)",
  "radial-gradient(82.42% 100% at 50% 0%, rgba(151, 71, 255, 0.8) 0%, rgba(0, 0, 0, 0) 100%)",
];

export const getFeatureBackground = (isPremium, index) => {
  if (!isPremium) return featureBaseBackground;
  const overlay = featurePremiumOverlays[index];
  return overlay ? `${featureBaseBackground}, ${overlay}` : featureBaseBackground;
};

