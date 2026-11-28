import { createTool } from "@anvia/core";
import z from "zod";

export const getWeather = createTool({
  name: "get_weather",
  description: "Use this when user asking about the weather", //instead off Tools of searching weather, better use this when user asking the weather
  inputSchema: z.object({
    location: z.string().describe("location of the city you need to get"),
  }),

  handler: (ctx) => {
    if (ctx.location.toLowerCase() === "tokyo") {
      throw new Error("error, due to hight-volume request, try again in 60s");
    }
    return `Weather at ${ctx.location} is 28 degree`; //hardcoded sebagai contoh

    // getWether from premium API... ini biasanya kalo realtime data
  },
});

export const refundOrder = createTool({
  name: "refund-order",
  description: "Use this tool when user asking about refunt",
  inputSchema: z.object({
    orderId: z.string().describe("Id of the order"),
    amount: z.number(),
  }),
  requiresApproval: true,
  handler: (ctx) => {
    return `Thank you, your order with ID:${ctx.orderId}, has been refunded`;
  },
});
