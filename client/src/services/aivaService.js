import {
  suggestedQuestions,
  demoReplies,
  fallbackReply,
  getWelcomeText,
} from "../data/aivaChat";

const REPLY_DELAY_MS = 900;

export const getWelcomeMessage = async (name) => {
  return {
    id: "welcome",
    sender: "aiva",
    text: getWelcomeText(name),
  };
};

export const getSuggestedQuestions = async () => {
  return suggestedQuestions;
};

// Demo reply now; this is the one place to call the real API later
export const sendMessage = async (text) => {
  await new Promise((resolve) => setTimeout(resolve, REPLY_DELAY_MS));

  const lowerText = text.toLowerCase();
  const match = demoReplies.find((item) =>
    item.keywords.some((keyword) => lowerText.includes(keyword))
  );

  return {
    id: `aiva-${Date.now()}`,
    sender: "aiva",
    text: match ? match.reply : fallbackReply,
    createdAt: new Date().toISOString(),
  };
};
