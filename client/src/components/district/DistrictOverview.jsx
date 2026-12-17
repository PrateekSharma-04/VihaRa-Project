import { CalendarDays } from "lucide-react";
import Container from "../common/Container";

const DistrictOverview = ({ district }) => {
  return (
    <section className="bg-cream py-16 md:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Overview */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl text-brand md:text-4xl">Overview</h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-700">
              {district.overview}
            </p>
          </div>

          {/* Best time and quick facts */}
          <aside className="space-y-6 rounded-2xl bg-white p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <CalendarDays className="mt-1 shrink-0 text-accent" size={24} aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-brand">Best time to visit</h3>
                <p className="mt-1 text-gray-600">{district.bestTime}</p>
              </div>
            </div>

            <dl className="space-y-4 border-t border-sand pt-6">
              {district.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs uppercase tracking-wide text-gray-600">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-brand">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
};

export default DistrictOverview;
