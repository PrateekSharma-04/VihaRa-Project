const devOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
];

// "https://site.app/" -> "https://site.app", the form browsers send
const clean = (origin) => origin.replace(/\/+$/, "");

// Origins the API answers across sites. In production only what CLIENT_ORIGINS lists.
export const resolveOrigins = ({ configured = [], nodeEnv = "development", logger } = {}) => {
  const listed = configured.map(clean);

  if (nodeEnv === "production") {
    if (!listed.length) {
      logger?.warn("CLIENT_ORIGINS is empty: cross-origin requests are not allowed");
    }
    return listed;
  }

  return [...new Set([...listed, ...devOrigins])];
};
