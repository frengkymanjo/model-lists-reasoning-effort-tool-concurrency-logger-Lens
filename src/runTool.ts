import { Agent, createTool } from "@anvia/core";
import { model } from "./models";
import { lens, tracing } from "./lens";
import z from "zod";

const getWeather = createTool({
  name: "get_weather",
  description: "use this tool to get realtime weather for a city",
  inputSchema: z.object({
    city: z.string(),
  }),
  handler: (ctx) => {
    return `The weather in the ${ctx.city} is 22 degree`;
  },
});

const SESSION_ID = "test123";
const USER_ID = "user1";

const agent = new Agent({
  id: "assitant",
  model: model,
  instructions: "You are a helpful assitant",
  tools: [getWeather],
  maxTurns: 4,
  observability: {
    observers: { lens: tracing },
  },
});

const PROMPT =
  "Can you please get the weather of Surabaya, Jakarta, and Bandung?, which one is good for swimming?";

try {
  const response = await agent.generate({
    prompt: PROMPT,
    toolConcurrency: 3,
    trace: {
      name: "chat-agent",
      sessionId: SESSION_ID,
      userId: USER_ID,
      tags: ["with-redaction"],
    },
  });

  console.log(response.text);
  await lens.flush();
} finally {
  await lens.close();
}
