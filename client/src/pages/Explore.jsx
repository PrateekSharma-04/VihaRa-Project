import { useSearchParams } from "react-router-dom";
import Container from "../components/common/Container";
import ExploreHero from "../components/explore/ExploreHero";
import ExploreSearch from "../components/explore/ExploreSearch";
import ExploreTabs from "../components/explore/ExploreTabs";
import DestinationsTab from "../components/explore/DestinationsTab";
import InterestsTab from "../components/explore/InterestsTab";
import PlanTripTab from "../components/explore/PlanTripTab";

const tabIds = ["destinations", "interests", "plan"];

const Explore = () => {
  const [params, setParams] = useSearchParams();

  const tab = tabIds.includes(params.get("tab")) ? params.get("tab") : "destinations";
  const query = params.get("q") || "";
  const region = params.get("region") || "all";
  const interest = params.get("interest") || "";

  // Keeps the state in the URL so links can be shared
  const updateParams = (changes, replace = false) => {
    const next = new URLSearchParams(params);

    Object.entries(changes).forEach(([key, value]) => {
      if (value && value !== "all") next.set(key, value);
      else next.delete(key);
    });

    setParams(next, { replace });
  };

  const handleTabChange = (id) => {
    updateParams({ tab: id === "destinations" ? "" : id });
  };

  // Searching always shows destinations
  const handleSearch = (value) => {
    updateParams({ q: value, tab: "" }, true);
  };

  return (
    <>
      <title>Explore Himachal | VihaRa</title>
      <meta
        name="description"
        content="Explore all 12 districts of Himachal Pradesh by place, interest or trip planning."
      />

      <ExploreHero />

      <section className="bg-cream py-12">
        <Container>
          <h2 className="sr-only">Find a destination</h2>

          <div className="mb-8">
            <ExploreSearch value={query} onChange={handleSearch} />
          </div>

          <ExploreTabs activeTab={tab} onChange={handleTabChange} />

          {/* Active tab */}
          <div
            id="explore-panel"
            role="tabpanel"
            aria-labelledby={`explore-tab-${tab}`}
            className="pt-10"
          >
            {tab === "destinations" && (
              <DestinationsTab
                query={query}
                region={region}
                onRegionChange={(value) => updateParams({ region: value })}
                onClearSearch={() => updateParams({ q: "", region: "" })}
              />
            )}

            {tab === "interests" && (
              <InterestsTab
                interest={interest}
                onInterestChange={(value) => updateParams({ interest: value })}
              />
            )}

            {tab === "plan" && <PlanTripTab />}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Explore;
