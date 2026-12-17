import { Link } from "react-router-dom";
import ImageWithFallback from "../common/ImageWithFallback";

const DistrictCard = ({ district }) => {
  const matchedPlaces = district.matchedPlaces || [];

  return (
    <Link
      to={`/himachal/${district.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <ImageWithFallback
          src={district.heroImage}
          alt={district.name}
          name={district.name}
          width={400}
          height={240}
          className="aspect-[5/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl text-brand">{district.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
          {district.tagline}
        </p>

        {/* Matching places from a search */}
        {matchedPlaces.length > 0 && (
          <p className="mt-3 text-xs text-accent">
            Matches: {matchedPlaces.map((place) => place.name).join(", ")}
          </p>
        )}

        <span className="mt-4 font-medium text-brand">Explore →</span>
      </div>
    </Link>
  );
};

export default DistrictCard;
