import { apiGet, isApiEnabled } from "./apiClient";

// Reads from the API when it is set up, and from local data otherwise
export const loadContent = async (path, fromApi, fromLocal) => {
  if (!isApiEnabled) return fromLocal();

  try {
    return fromApi(await apiGet(path));
  } catch (error) {
    console.warn(`VihaRa API request failed, showing local data: ${error.message}`);
    return fromLocal();
  }
};
