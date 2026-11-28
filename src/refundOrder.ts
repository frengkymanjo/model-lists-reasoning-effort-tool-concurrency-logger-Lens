import { model } from "./models";
import { Agent } from "@anvia/core";
import { getWeather, refundOrder } from "./tools";
import { confirm } from "@inquirer/prompts";

const agent = new Agent({
  id: "my-assitant",
  model: model,
  instructions: "You are a helpful assitant",
  maxTurns: 10,
  tools: [refundOrder],
});

let response = await agent.generate({
  prompt: "Please refund my order ID123, $15",
});

while (
  response.type === "interaction" &&
  response.interaction.type === "tool-approval"
) {
  const tool = response.interaction;
  const approved = await confirm({
    message: `Agent wanted to call ${tool.toolName} Approved?`,
  });

  response = await agent.generate({
    continuation: response.continuation,
    response: { type: "tool-approval", approved },
  });
}

if (response.type === "response") {
  console.log(response.text);
}
