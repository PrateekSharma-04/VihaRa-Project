const AiVaMessage = ({ message }) => {
  const isUser = message.sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] whitespace-pre-line rounded-2xl px-5 py-3 leading-relaxed sm:max-w-[75%] ${
          isUser ? "rounded-br-sm bg-brand text-white" : "rounded-bl-sm bg-white text-gray-800 shadow-sm"
        }`}
      >
        {message.text}
      </p>
    </div>
  );
};

export default AiVaMessage;
