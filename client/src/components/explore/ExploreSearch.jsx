import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Search } from "lucide-react";

const ExploreSearch = ({ value, onChange }) => {
  const inputRef = useRef(null);
  const location = useLocation();

  // The navbar search button sends us here asking for focus
  useEffect(() => {
    if (location.state && location.state.focusSearch) {
      inputRef.current?.focus();
    }
  }, [location.key, location.state]);

  return (
    <div className="relative mx-auto max-w-2xl">
      <label htmlFor="explore-search" className="sr-only">
        Search districts and places
      </label>
      <Search
        size={20}
        aria-hidden="true"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        ref={inputRef}
        id="explore-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search districts or places…"
        className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-6 text-brand focus:border-brand focus:outline-none"
      />
    </div>
  );
};

export default ExploreSearch;
