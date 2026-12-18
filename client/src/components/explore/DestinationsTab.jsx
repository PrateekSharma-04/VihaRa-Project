import Button from "../common/Button";
import DistrictCard from "./DistrictCard";
import useDebouncedValue from "../../hooks/useDebouncedValue";
import useServiceData from "../../hooks/useServiceData";
import { getRegions, searchPlaces } from "../../services/placesService";

const MIN_SEARCH_LENGTH = 2;
const SEARCH_DELAY_MS = 300;

const DestinationsTab = ({ query, region, onRegionChange, onClearSearch }) => {
  const { data: regions } = useServiceData(getRegions);
  const text = query.trim();
  const term = useDebouncedValue(
    text.length < MIN_SEARCH_LENGTH ? "" : text,
    SEARCH_DELAY_MS
  );
  // The previous results stay on screen until the new ones arrive
  const { lastData: results, lastArgs } = useServiceData(searchPlaces, term);
  const shownTerm = lastArgs?.[0];

  const activeRegion = (regions || []).find((item) => item.id === region);
  const districts = (results || []).filter(
    (district) => !activeRegion || activeRegion.districtIds.includes(district.id)
  );

  return (
    <div>
      {/* Region filter */}
      <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter by region">
        <button
          type="button"
          aria-pressed={!activeRegion}
          onClick={() => onRegionChange("all")}
          className={`rounded-full border px-5 py-2 text-sm transition ${
            !activeRegion ? "border-brand bg-brand text-white" : "border-brand text-brand"
          }`}
        >
          All regions
        </button>

        {(regions || []).map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={region === item.id}
            onClick={() => onRegionChange(item.id)}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              region === item.id ? "border-brand bg-brand text-white" : "border-brand text-brand"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Results */}
      {results && districts.length === 0 ? (
        <div className="mt-12 text-center" role="status">
          <p className="font-serif text-2xl text-brand">No places found</p>
          <p className="mt-2 text-gray-600">
            Nothing matches {shownTerm ? `"${shownTerm}"` : "this filter"}. Try a district name
            such as Kullu or Kinnaur.
          </p>
          <Button variant="secondary" className="mt-6" onClick={onClearSearch}>
            Clear search and filters
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {districts.map((district) => (
            <DistrictCard key={district.id} district={district} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DestinationsTab;
