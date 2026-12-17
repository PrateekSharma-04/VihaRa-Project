// A link without `to` is shown as "Coming soon"
export const footerColumns = [
  {
    title: "EXPLORE",
    links: [
      { label: "AI Guide", to: "/aiva" },
      { label: "Smart Map" },
      { label: "Destinations", to: "/explore" },
      { label: "Stories", to: "/stories" },
    ],
  },
  {
    title: "ABOUT",
    links: [
      { label: "Sustainability" },
      { label: "Rural Tourism", to: "/explore?tab=interests&interest=nature-rural" },
      { label: "Safety", to: "/explore?tab=plan" },
      { label: "Contact" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Privacy Policy" },
      { label: "Terms of Service" },
      { label: "Cookie Policy" },
    ],
  },
];

// Add an `href` when the real account exists
export const socialLinks = [
  { label: "Instagram", icon: "instagram" },
  { label: "Twitter", icon: "twitter" },
  { label: "Facebook", icon: "facebook" },
  { label: "LinkedIn", icon: "linkedin" },
];
