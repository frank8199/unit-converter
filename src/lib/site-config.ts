import type { SceneCategory } from "./conversions/types";

export const sceneCategories: SceneCategory[] = [
  {
    id: "cooking",
    name: "Kitchen & Cooking",
    description:
      "Convert cups, tablespoons, ounces, and temperatures for your recipes.",
    icon: "utensils",
    color: "orange",
  },
  {
    id: "travel",
    name: "Travel & Navigation",
    description:
      "Convert miles to kilometers, Fahrenheit to Celsius, and fuel economy.",
    icon: "plane",
    color: "blue",
  },
  {
    id: "diy",
    name: "Home & DIY",
    description:
      "Convert feet, inches, square footage, and gallons for your home projects.",
    icon: "wrench",
    color: "green",
  },
  {
    id: "fitness",
    name: "Fitness & Health",
    description:
      "Convert pounds to kilograms, feet/inches to centimeters, and stone.",
    icon: "heart",
    color: "red",
  },
  {
    id: "automotive",
    name: "Automotive",
    description:
      "Convert HP to kW, PSI to bar, and MPG to L/100km for your car.",
    icon: "car",
    color: "slate",
  },
  {
    id: "office",
    name: "Office & Printing",
    description:
      "Convert paper sizes (Letter vs A4) and inches to centimeters.",
    icon: "printer",
    color: "purple",
  },
];

export const siteConfig = {
  name: "ConvertLive",
  tagline: "Imperial ↔ Metric, Instantly",
  description:
    "Free, fast unit converter for everyday use. Convert inches to cm, pounds to kg, Fahrenheit to Celsius, cups to ml, and more.",
  url: "https://convertlive.org",
  ogImage: "/og-image.png",
};

export const ADSENSE_CONFIG = {
  clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",
  enabled: process.env.NODE_ENV === "production",
  slots: {
    bannerTop: process.env.NEXT_PUBLIC_AD_SLOT_BANNER || "",
    rectangleMid: process.env.NEXT_PUBLIC_AD_SLOT_RECTANGLE_MID || "",
    rectangleBottom: process.env.NEXT_PUBLIC_AD_SLOT_RECTANGLE_BOTTOM || "",
    sidebarSticky: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || "",
  },
} as const;

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "";
