import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import DestinationGroups from "./DestinationGroups";
import useDestinationGroups from "../../hooks/useDestinationGroups";

const MobileMenu = ({ onClose }) => {
  const [destinationsOpen, setDestinationsOpen] = useState(false);
  const [groupBy, setGroupBy] = useState("regions");
  const { regionGroups, landscapeGroups } = useDestinationGroups();

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      id="mobile-menu"
      className="max-h-[80vh] overflow-y-auto bg-white shadow-md md:hidden"
    >
      <div className="flex flex-col gap-2 px-6 py-6 text-lg font-medium text-brand">
        {/* Destinations accordion */}
        <button
          type="button"
          aria-expanded={destinationsOpen}
          aria-controls="mobile-destinations"
          onClick={() => setDestinationsOpen(!destinationsOpen)}
          className="flex items-center justify-between py-2"
        >
          Destinations
          <ChevronDown
            size={20}
            aria-hidden="true"
            className={`transition-transform ${destinationsOpen ? "rotate-180" : ""}`}
          />
        </button>

        {destinationsOpen && (
          <div id="mobile-destinations" className="pb-4 text-base font-normal">
            <div className="mb-4 flex gap-2">
              <button
                type="button"
                aria-pressed={groupBy === "regions"}
                onClick={() => setGroupBy("regions")}
                className={`rounded-full px-4 py-1 text-sm ${
                  groupBy === "regions" ? "bg-brand text-white" : "bg-sand text-brand"
                }`}
              >
                Regions
              </button>
              <button
                type="button"
                aria-pressed={groupBy === "landscape"}
                onClick={() => setGroupBy("landscape")}
                className={`rounded-full px-4 py-1 text-sm ${
                  groupBy === "landscape" ? "bg-brand text-white" : "bg-sand text-brand"
                }`}
              >
                Landscape
              </button>
            </div>

            <DestinationGroups
              layout="stack"
              groups={groupBy === "regions" ? regionGroups : landscapeGroups}
            />
          </div>
        )}

        {/* Page links */}
        <Link to="/aiva" className="py-2">
          Explore with AiVa
        </Link>

        <Link to="/stories" className="py-2">
          Stories
        </Link>
      </div>
    </div>
  );
};

export default MobileMenu;
