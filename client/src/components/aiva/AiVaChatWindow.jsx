import { useEffect, useRef } from "react";
import AiVaMessage from "./AiVaMessage";
import AiVaSuggestions from "./AiVaSuggestions";
import AiVaTypingIndicator from "./AiVaTypingIndicator";

const AiVaChatWindow = ({ name, welcome, messages, suggestions, isTyping, onSuggest }) => {
  const endRef = useRef(null);

  // Keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label={`Conversation with ${name}`}
      className="flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6"
    >
      {welcome && <AiVaMessage message={welcome} />}

      {/* Suggested questions while the chat is empty */}
      {messages.length === 0 && (
        <AiVaSuggestions questions={suggestions} onSelect={onSuggest} />
      )}

      {messages.map((message) => (
        <AiVaMessage key={message.id} message={message} />
      ))}

      {isTyping && <AiVaTypingIndicator name={name} />}

      <div ref={endRef} />
    </div>
  );
};

export default AiVaChatWindow;
