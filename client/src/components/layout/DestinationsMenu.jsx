import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import DestinationGroups from "./DestinationGroups";
import useDestinationGroups from "../../hooks/useDestinationGroups";
import { preloadWhenIdle } from "../../utils/preloadImages";

const tabs = [
  { id: "regions", label: "Regions" },
  { id: "landscape", label: "Explore by Landscape" },
];

const DestinationsMenu = ({ open, onOpenChange, textColor }) => {
  const [activeTab, setActiveTab] = useState("regions");
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const { regionGroups, landscapeGroups } = useDestinationGroups();

  // Fetch the region pictures before the first open (desktop only)
  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    preloadWhenIdle(regionGroups.map((group) => group.image));
  });

  // Close on click outside
  useEffect(() => {
    if (!open) return;

    const handleMouseDown = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        onOpenChange(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [open, onOpenChange]);

  // Close on Escape and return focus to the button
  const handleKeyDown = (event) => {
    if (event.key === "Escape" && open) {
      onOpenChange(false);
      buttonRef.current?.focus();
    }
  };

  // A mouse click keeps the menu open (hover already opened it);
  // keyboard Enter or Space (detail 0) toggles it
  const handleTriggerClick = (event) => {
    onOpenChange(event.detail > 0 ? true : !open);
  };

  return (
    <div
      ref={wrapperRef}
      className="flex h-full items-center"
      onMouseEnter={() => onOpenChange(true)}
      onMouseLeave={() => onOpenChange(false)}
      onKeyDown={handleKeyDown}
    >
      {/* Trigger */}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="destinations-panel"
        onClick={handleTriggerClick}
        className={`flex items-center gap-1 border-b-2 py-1 transition-colors duration-300 ${textColor} ${
          open ? "border-accent" : "border-transparent"
        }`}
      >
        Destinations
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Mega menu panel */}
      {open && (
        <div
          id="destinations-panel"
          className="absolute left-0 right-0 top-full border-t border-gray-200 bg-cream shadow-lg"
        >
          <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-16">
            {/* Tabs */}
            <div role="tablist" className="mb-8 flex justify-center gap-8 border-b border-gray-300">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`-mb-px border-b-2 pb-3 text-lg transition-colors ${
                    activeTab === tab.id
                      ? "border-accent font-semibold text-brand"
                      : "border-transparent text-brand/60 hover:text-brand"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <DestinationGroups
              groups={activeTab === "regions" ? regionGroups : landscapeGroups}
              showImages={activeTab === "regions"}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationsMenu;
