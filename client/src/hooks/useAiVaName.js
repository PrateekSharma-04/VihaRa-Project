import { useState } from "react";

const STORAGE_KEY = "vihara.aivaName";
const DEFAULT_NAME = "AiVa";
const MAX_LENGTH = 30;

const readName = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_NAME;
  } catch {
    return DEFAULT_NAME;
  }
};

// AiVa's custom name, saved in localStorage
const useAiVaName = () => {
  const [name, setNameState] = useState(readName);

  const setName = (value) => {
    const cleaned = value.trim().slice(0, MAX_LENGTH) || DEFAULT_NAME;

    try {
      localStorage.setItem(STORAGE_KEY, cleaned);
    } catch {
      // Storage can be blocked; the name still works for this visit
    }

    setNameState(cleaned);
    return cleaned;
  };

  return { name, setName, defaultName: DEFAULT_NAME, maxLength: MAX_LENGTH };
};

export default useAiVaName;
