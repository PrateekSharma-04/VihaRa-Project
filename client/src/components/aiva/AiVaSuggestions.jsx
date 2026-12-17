const AiVaSuggestions = ({ questions, onSelect }) => {
  return (
    <div>
      <p className="mb-3 text-sm text-gray-600">Try asking:</p>
      <div className="flex flex-wrap gap-2">
        {questions.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => onSelect(question)}
            className="rounded-full border border-brand px-4 py-2 text-sm text-brand transition hover:bg-brand hover:text-white"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AiVaSuggestions;
