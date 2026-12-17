import { Link } from "react-router-dom";

const DestinationGroups = ({ groups, layout = "columns", showImages = false }) => {
  const gridClasses =
    layout === "columns"
      ? "grid gap-8 md:grid-cols-2 lg:grid-cols-4"
      : "flex flex-col gap-6";

  return (
    <div className={gridClasses}>
      {groups.map((group) => (
        <div key={group.id}>
          {/* Region artwork (desktop menu only) */}
          {showImages && group.image && (
            <div className="mb-4 overflow-hidden">
              <img
                src={group.image}
                alt=""
                width={512}
                height={488}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-contain transition-transform duration-300 ease-out hover:scale-105"
              />
            </div>
          )}

          {/* Group title */}
          <h3 className="font-serif text-lg font-bold text-brand">{group.name}</h3>

          {group.description && (
            <p className="mt-1 text-sm text-gray-600">{group.description}</p>
          )}

          {/* District links */}
          <ul className="mt-3 space-y-2">
            {group.districts.map((district) => (
              <li key={district.id}>
                <Link
                  to={`/himachal/${district.id}`}
                  className="text-brand transition-colors hover:text-accent focus-visible:text-accent"
                >
                  {district.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default DestinationGroups;
