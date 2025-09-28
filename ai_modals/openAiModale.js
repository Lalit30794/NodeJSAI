import { ChatOpenAI } from "@langchain/openai";

const openAiModale = new ChatOpenAI({
  modelName: "gpt-4o-mini", // ✅ valid model
  temperature: 0.7,
  maxTokens: 2000,
  verbose: true,
  openAIApiKey: process.env.OPENAI_API_KEY,
});

export default openAiModale;
