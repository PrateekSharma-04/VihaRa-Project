import { useState } from "react";
import { Link } from "react-router-dom";
import useAiVaName from "../../hooks/useAiVaName";

export default function AiVaRename() {
  const { name, setName, defaultName, maxLength } = useAiVaName();
  const [value, setValue] = useState(name === defaultName ? "" : name);
  const [savedName, setSavedName] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSavedName(setName(value));
  };

  return (
    <section id="rename-guide" className="bg-[#F5F2EC] py-28">

      <div className="max-w-3xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-5xl font-serif text-[#1F3D34]">
          Make It Personal
        </h2>

        <p className="text-center text-gray-600 mt-4 text-lg">
          AiVa adapts to your style, your pace, and your preferences.
        </p>

        {/* Card */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm mt-12 p-10">

          <label htmlFor="aiva-name" className="block text-[#1F3D34] mb-4">
            What would you like to call your guide?
          </label>

          {/* Input */}
          <input
            id="aiva-name"
            type="text"
            maxLength={maxLength}
            placeholder="Enter a name..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full border border-[#1F3D34] rounded-xl px-6 py-4 text-lg outline-none"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-brand hover:bg-brand-dark text-white py-4 rounded-xl text-lg font-medium transition"
          >
            Save Name
          </button>

          {/* Saved message */}
          <p role="status" className="text-center text-brand mt-4 min-h-6">
            {savedName && (
              <>
                Saved. Your guide is now {savedName}.{" "}
                <Link to="/aiva/chat" className="underline">
                  Start chatting
                </Link>
              </>
            )}
          </p>

          {/* Note */}
          <p className="text-center text-gray-400 text-sm mt-2">
            You can change your guide's name anytime on this page.
          </p>

        </form>

      </div>

    </section>
  );
}
