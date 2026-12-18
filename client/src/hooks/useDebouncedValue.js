import { useEffect, useState } from "react";

// Follows a text value once it has stopped changing. Emptying it applies at once.
const useDebouncedValue = (value, delayMs) => {
  const [settled, setSettled] = useState(value);

  if (!value && settled) setSettled(value);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return value ? settled : value;
};

export default useDebouncedValue;
