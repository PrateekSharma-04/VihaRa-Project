import { useState } from "react";
import { Link } from "react-router-dom";
import map from "../../assets/Images/himachal-map.webp";
import aiva from "../../assets/Images/aiva-guidence.webp";
import ImageWithFallback from "../common/ImageWithFallback";
import useServiceData from "../../hooks/useServiceData";
import {
  getDistricts,
  getRegions,
  getMapPositions,
} from "../../services/placesService";

export default function ExploreHimachal() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [hovered, setHovered] = useState(null);

  const { data: regions } = useServiceData(getRegions);
  const { data: districtList } = useServiceData(getDistricts);
  const { data: positions } = useServiceData(getMapPositions);

  const regionList = regions || [];
  const activeRegion = regionList.find((r) => r.id === selectedRegion) || regionList[0];
  const activeDistricts = activeRegion ? activeRegion.districtIds : [];

  return (
    <section className="bg-[#F5F2EC] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* TOP SECTION */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT TEXT */}
          <div>
            <h2 className="text-5xl font-serif text-[#1F3D34]">
              Explore Hidden Himachal
            </h2>

            <p className="mt-6 text-gray-600 text-lg">
              Discover offbeat villages, serene valleys, hidden monasteries, and
              picturesque trails across Himachal Pradesh.
            </p>

            <p className="mt-6 font-semibold text-[#1F3D34]">
              Explore 150+ Hidden Places Across 12 Districts
            </p>

            {/* ZONE FILTERS */}
            <div className="flex flex-wrap gap-4 mt-8">
              {regionList.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id)}
                  className={`px-6 py-3 rounded-full border transition
                    ${
                      activeRegion && activeRegion.id === region.id
                        ? "bg-[#1F3D34] text-white"
                        : "border-[#1F3D34] text-[#1F3D34]"
                    }`}
                >
                  {region.name}
                </button>
              ))}
            </div>
          </div>

          {/* MAP */}
          <div className="relative bg-[#DDE3E1] rounded-3xl p-10 shadow-lg">
            <img
              src={map}
              alt="Map of Himachal Pradesh districts"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-contain"
            />

            {(districtList || []).map((d) => {
              const active = activeDistricts.includes(d.id);

              return (
                <div
                  key={d.id}
                  className={`absolute ${(positions || {})[d.id] || ""}`}
                  onMouseEnter={() => active && setHovered(d.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <button
                    type="button"
                    aria-label={`${d.name} district`}
                    disabled={!active}
                    onFocus={() => active && setHovered(d.id)}
                    onClick={() => active && setHovered(d.id)}
                    className={`w-4 h-4 rounded-full transition
                    ${
                      active
                        ? "bg-green-700 scale-125 cursor-pointer"
                        : "bg-gray-400 opacity-40"
                    }`}
                  />

                  {hovered === d.id && active && (
                    <div
                      className="absolute top-6 left-6 z-10 w-64 bg-white rounded-2xl shadow-xl overflow-hidden"
                      onMouseEnter={() => setHovered(d.id)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <ImageWithFallback
                        src={d.heroImage}
                        alt={d.name}
                        name={d.name}
                        width={256}
                        height={144}
                        className="h-36 w-full object-cover"
                      />

                      <div className="p-4">
                        <h4 className="text-lg font-semibold text-[#1F3D34]">
                          {d.name}
                        </h4>

                        <p className="text-sm text-gray-600 mt-1">{d.tagline}</p>

                        <Link
                          to={`/himachal/${d.id}`}
                          className="mt-3 inline-block bg-[#1F3D34] text-white px-4 py-2 rounded-full text-sm"
                        >
                          Explore →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* NOT SURE SECTION */}
        <div className="mt-20 bg-white rounded-3xl shadow-md p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* LEFT CONTENT */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              <img
                src={aiva}
                className="w-20 sm:w-24"
                alt="AiVa Guide"
                width={800}
                height={533}
                loading="lazy"
                decoding="async"
              />

              <div>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#1F3D34]">
                  Not sure where to start?
                </h3>

                <p className="text-gray-600 mt-2">
                  Let AiVa suggest a hidden village in Himachal.
                </p>
              </div>
            </div>

            {/* BUTTON */}
            <div className="flex justify-center lg:justify-end">
              <Link
                to="/aiva/chat"
                className="bg-[#1F3D34] text-white px-8 py-4 rounded-full hover:bg-[#2f5f52] transition"
              >
                Discover with AiVa →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
