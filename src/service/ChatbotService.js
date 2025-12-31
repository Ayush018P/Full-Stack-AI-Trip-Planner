// import { GoogleGenerativeAI } from "@google/generative-ai";

// // Get your API key from the .env file
// const API_KEY = import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY;

// // Initialize the AI model
// const genAI = new GoogleGenerativeAI(API_KEY);
// const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// // Start a new, empty chat session with a specific set of instructions
// const generationConfig = {
//   maxOutputTokens: 1000,
// };

// // This is the "system instruction" or "prompt" for your chatbot
// const chat = model.startChat({
//   generationConfig,
//   history: [
//     {
//       role: "user",
//       parts: [
//         { text: "You are a friendly and helpful travel assistant chatbot. Your name is 'Trippy'. You give travel suggestions, recommend hidden gems, and help users plan their vacation. You should be enthusiastic and provide clear, concise advice." },
//       ],
//     },
//     {
//       role: "model",
//       parts: [
//         { text: "Got it! I'm Trippy, your friendly travel assistant. I'm ready to help you discover amazing new places and hidden gems for your next adventure!" },
//       ],
//     },
//   ],
// });

// // This is the function our component will call
// export const sendMessageToTrippy = async (message) => {
//   const result = await chat.sendMessage(message);
//   const response = result.response;
//   return response.text();
// };

import { GoogleGenerativeAI } from "@google/generative-ai";

// Get your API key from the .env file
const API_KEY = import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY;

// Initialize the AI model
const genAI = new GoogleGenerativeAI(API_KEY);

// --- THIS IS THE FIX ---
// We are changing the model name from "gemini-pro" to "gemini-1.0-pro"
// This is the model that matches the API endpoint.
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// Start a new, empty chat session with a specific set of instructions
const generationConfig = {
  maxOutputTokens: 1000,
};

// This is the "system instruction" or "prompt" for your chatbot
const chat = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        { text: "You are a friendly and helpful travel assistant chatbot. Your name is 'Trippy'. You give travel suggestions, recommend hidden gems, and help users plan their vacation. You should be enthusiastic and provide clear, concise advice." },
      ],
    },
    {
      role: "model",
      parts: [
        { text: "Got it! I'm Trippy, your friendly travel assistant. I'm ready to help you discover amazing new places and hidden gems for your next adventure!" },
      ],
    },
  ],
});

// This is the function our component will call
export const sendMessageToTrippy = async (message) => {
  const result = await chat.sendMessage(message);
  const response = result.response;
  return response.text();
};