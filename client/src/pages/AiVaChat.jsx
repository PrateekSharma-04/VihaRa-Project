import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import AiVaChatHeader from "../components/aiva/AiVaChatHeader";
import AiVaChatWindow from "../components/aiva/AiVaChatWindow";
import AiVaChatInput from "../components/aiva/AiVaChatInput";
import useAiVaName from "../hooks/useAiVaName";
import useServiceData from "../hooks/useServiceData";
import { getDistrictById } from "../services/placesService";
import {
  getSuggestedQuestions,
  getWelcomeMessage,
  sendMessage,
} from "../services/aivaService";

const AiVaChat = () => {
  const [searchParams] = useSearchParams();
  const districtId = searchParams.get("district") || "";

  const { name } = useAiVaName();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const { data: welcome } = useServiceData(getWelcomeMessage, name);
  const { data: suggestions } = useServiceData(getSuggestedQuestions);
  const { data: district } = useServiceData(getDistrictById, districtId);

  // Pre-fills the first question when we arrive from a district page
  const prefill = district
    ? `Help me plan a trip to ${district.name}: best time, places and tips.`
    : "";

  const handleSend = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: "user", text: trimmed },
    ]);
    setIsTyping(true);

    try {
      const reply = await sendMessage(trimmed);
      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          sender: "aiva",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <title>{`Chat with ${name} | VihaRa`}</title>
      <meta
        name="description"
        content="Ask AiVa about villages, routes, seasons and culture in Himachal Pradesh. Demo mode."
      />

      <section className="bg-cream pt-20">
        <div className="mx-auto flex h-[calc(100dvh-5rem)] min-h-[520px] max-w-[900px] flex-col overflow-hidden bg-cream">
          <AiVaChatHeader name={name} />

          <AiVaChatWindow
            name={name}
            welcome={welcome}
            messages={messages}
            suggestions={suggestions || []}
            isTyping={isTyping}
            onSuggest={handleSend}
          />

          {/* Demo note */}
          <p className="px-4 pb-2 text-center text-xs text-gray-500">
            {name} is in demo mode. In an emergency, call 112.
          </p>

          <AiVaChatInput
            key={prefill}
            name={name}
            initialValue={prefill}
            disabled={isTyping}
            onSend={handleSend}
          />
        </div>
      </section>
    </>
  );
};

export default AiVaChat;
