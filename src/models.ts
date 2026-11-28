import { OpenAIClient } from "@anvia/openai";

const baseUrl = Bun.env.OPENAI_BASE_URL;
const apiKey = Bun.env.OPENAI_API_KEY;

if (!baseUrl || !apiKey) throw new Error("baseurl and apikey are empty");

const client = new OpenAIClient({
  baseUrl,
  apiKey,
});

// const models = await client.listModels();
// console.log(models);

export const model = client.completionModel({
  modelId: "gpt-6-luna",
  api: "chat",
});

// console.log(model.controls?.reasoningEffort);
