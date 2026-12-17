import { Check } from "lucide-react";
import Button from "../common/Button";
import Container from "../common/Container";

const DistrictTips = ({ district }) => {
  return (
    <section className="bg-white py-16 md:py-20">
      <Container>
        <h2 className="font-serif text-3xl text-brand md:text-4xl">Travel tips</h2>

        {/* Tips */}
        <ul className="mt-8 max-w-3xl space-y-4">
          {district.tips.map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-gray-700">
              <Check className="mt-1 shrink-0 text-accent" size={20} aria-hidden="true" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        {/* AiVa call to action */}
        <div className="mt-12 rounded-3xl bg-brand p-8 text-center text-white md:p-12">
          <p className="font-serif text-2xl md:text-3xl">
            Ready to plan your journey to {district.name}?
          </p>
          <div className="mt-6">
            <Button to={`/aiva/chat?district=${district.id}`} variant="light">
              Plan this with AiVa
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default DistrictTips;
