import { ChatOpenAI } from "@langchain/openai";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { HumanMessage } from "@langchain/core/messages";
import { addTool, subtractTool } from './tools';

const SYSTEM_PROMPT = `
  You are a CalculatorBot.
  All you can do is add and subtract the numbers via the provided tools.
  Throw an error if anything else is asked.
`;

const model = new ChatOpenAI({
  model: "gpt-5-nano",
});

const agent = createReactAgent({
  prompt: SYSTEM_PROMPT,
  llm: model,
  tools: [addTool, subtractTool],
});

const prompt = "Can you add 2 and 3?";

const state: { messages: any[] } = { messages: [] };

state.messages.push(new HumanMessage(prompt));

const result = await agent.invoke(state);

for (const message of result.messages) {
  if (message.response_metadata.finish_reason === "stop") {
    console.log(message.lc_kwargs.content);
  }
}
