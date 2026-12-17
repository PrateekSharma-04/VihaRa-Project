const tabs = [
  { id: "destinations", label: "Destinations" },
  { id: "interests", label: "Interests" },
  { id: "plan", label: "Plan Your Trip" },
];

const ExploreTabs = ({ activeTab, onChange }) => {
  // Left and right arrows move between tabs
  const handleKeyDown = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(index + step + tabs.length) % tabs.length];
    onChange(next.id);
    document.getElementById(`explore-tab-${next.id}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Explore sections"
      className="flex justify-center gap-4 border-b border-gray-300 sm:gap-12"
    >
      {tabs.map((tab, index) => {
        const selected = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`explore-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls="explore-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`-mb-px border-b-2 whitespace-nowrap px-2 pb-4 text-sm font-medium transition-colors sm:text-lg ${
              selected
                ? "border-brand text-brand"
                : "border-transparent text-gray-600 hover:text-brand"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default ExploreTabs;
