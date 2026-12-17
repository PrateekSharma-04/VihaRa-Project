import { ArrowLeft, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const AiVaChatHeader = ({ name }) => {
  return (
    <header className="flex items-center justify-between border-b border-sand bg-white px-4 py-4 sm:px-6">
      {/* Back link and name */}
      <div className="flex items-center gap-4">
        <Link
          to="/aiva"
          aria-label="Back to AiVa"
          className="text-brand hover:text-accent"
        >
          <ArrowLeft size={22} />
        </Link>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
            <Sparkles size={20} aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-serif text-xl text-brand">{name}</h1>
            <p className="text-xs text-gray-600">Your Himachal travel companion</p>
          </div>
        </div>
      </div>

      {/* Mode label */}
      <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent">
        Demo mode
      </span>
    </header>
  );
};

export default AiVaChatHeader;
