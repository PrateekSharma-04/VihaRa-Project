import DistrictCard from "./DistrictCard";
import useServiceData from "../../hooks/useServiceData";
import { iconMap } from "../../utils/iconMap";
import { getDistrictsByInterest, getInterests } from "../../services/placesService";

const InterestsTab = ({ interest, onInterestChange }) => {
  const { data: interests } = useServiceData(getInterests);
  const { data: districts } = useServiceData(getDistrictsByInterest, interest);

  const activeInterest = (interests || []).find((item) => item.id === interest);

  return (
    <div>
      {/* Interest cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(interests || []).map((item) => {
          const Icon = iconMap[item.icon];
          const selected = item.id === interest;

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onInterestChange(selected ? "" : item.id)}
              className={`rounded-xl border p-6 text-left shadow-sm transition hover:shadow-md ${
                selected ? "border-brand bg-brand text-white" : "border-gray-100 bg-white text-brand"
              }`}
            >
              {Icon && <Icon size={24} aria-hidden="true" className="mb-4" />}
              <span className="block font-serif text-xl">{item.name}</span>
              <p className={`mt-2 text-sm ${selected ? "text-white/80" : "text-gray-600"}`}>
                {item.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Matching districts */}
      {activeInterest && (
        <div className="mt-12" role="status">
          <h3 className="font-serif text-2xl text-brand">
            Districts for {activeInterest.name.toLowerCase()}
          </h3>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {(districts || []).map((district) => (
              <DistrictCard key={district.id} district={district} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InterestsTab;
