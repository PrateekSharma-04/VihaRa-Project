import { useEffect, useState } from "react";

// Calls a service function and returns { data, loading, error }.
// Arguments must be JSON-friendly (ids, strings, numbers).
const useServiceData = (loader, ...args) => {
  const key = JSON.stringify(args);
  const [state, setState] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    let cancelled = false;

    loader(...JSON.parse(key))
      .then((data) => {
        if (!cancelled) setState({ key, data, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ key, data: null, error });
      });

    return () => {
      cancelled = true;
    };
  }, [loader, key]);

  const loading = state.key !== key;

  return { data: loading ? null : state.data, loading, error: loading ? null : state.error };
};

export default useServiceData;
