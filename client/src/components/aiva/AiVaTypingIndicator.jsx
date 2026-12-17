const AiVaTypingIndicator = ({ name }) => {
  return (
    <div className="flex justify-start" role="status">
      <span className="sr-only">{name} is typing</span>
      <div className="flex gap-1.5 rounded-2xl rounded-bl-sm bg-white px-5 py-4 shadow-sm" aria-hidden="true">
        <span className="h-2 w-2 animate-bounce rounded-full bg-brand/60" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-brand/60 [animation-delay:150ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-brand/60 [animation-delay:300ms]" />
      </div>
    </div>
  );
};

export default AiVaTypingIndicator;
