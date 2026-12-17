import { useState } from "react";
import Button from "../common/Button";
import useServiceData from "../../hooks/useServiceData";
import { iconMap } from "../../utils/iconMap";
import { getTravelInfo } from "../../services/placesService";

const PlanTripTab = () => {
  const [openItem, setOpenItem] = useState(null);
  const { data: groups } = useServiceData(getTravelInfo);

  return (
    <div>
      {/* Travel info columns */}
      <div className="grid gap-8 md:grid-cols-3">
        {(groups || []).map((group) => (
          <div key={group.id}>
            <h3 className="mb-6 font-serif text-2xl text-brand">{group.title}</h3>

            <ul className="space-y-3">
              {group.items.map((item) => {
                const Icon = iconMap[item.icon];
                const open = openItem === item.id;

                return (
                  <li key={item.id} className="rounded-xl border border-gray-100 bg-white shadow-sm">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`travel-${item.id}`}
                      onClick={() => setOpenItem(open ? null : item.id)}
                      className="flex w-full items-start gap-3 p-4 text-left"
                    >
                      {Icon && <Icon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />}
                      <span>
                        <span className="block font-medium text-brand">{item.title}</span>
                        <span className="mt-1 block text-sm text-gray-600">{item.description}</span>
                      </span>
                    </button>

                    {open && (
                      <ul id={`travel-${item.id}`} className="space-y-1 border-t border-sand px-4 py-3 pl-14 text-sm text-gray-700">
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                        {item.verified && (
                          <li className="pt-2 text-xs font-medium text-brand">{item.verified}</li>
                        )}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* AiVa call to action */}
      <div className="mt-16 rounded-3xl bg-brand p-10 text-center text-white md:p-14">
        <h3 className="font-serif text-3xl">Not sure where to start?</h3>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          Tell AiVa your dates and interests, and get a route through Himachal.
        </p>
        <div className="mt-8">
          <Button to="/aiva/chat" variant="light" className="px-10 py-4 text-lg">
            Plan my trip with AiVa
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PlanTripTab;
