import { useState } from "react";
import { Send } from "lucide-react";

const AiVaChatInput = ({ name, initialValue = "", disabled, onSend }) => {
  const [value, setValue] = useState(initialValue);

  // Enter submits the form
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!value.trim() || disabled) return;

    onSend(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 border-t border-sand bg-white px-4 py-4 sm:px-6">
      <label htmlFor="aiva-chat-input" className="sr-only">
        Message {name}
      </label>
      <input
        id="aiva-chat-input"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={`Ask ${name} about villages, routes or culture…`}
        className="min-w-0 flex-1 rounded-full border border-gray-300 px-5 py-3 focus:border-brand focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Send message"
        disabled={disabled || !value.trim()}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white transition hover:bg-brand-dark disabled:opacity-40"
      >
        <Send size={20} />
      </button>
    </form>
  );
};

export default AiVaChatInput;
