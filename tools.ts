import { tool } from "@langchain/core/tools";
import z from "zod";

const add = (a: number, b: number) => {
  return a + b;
};

const subtract = (a: number, b: number) => {
  return a - b;
};

export const addTool = tool(({ a, b }) => {
  return add(a, b);
}, {
  name: 'Add',
  description: 'Adds two numbers and returns the sum',
  schema: z.object({
    a: z.number().describe('the first number'),
    b: z.number().describe('the second number'),
  }),
});

export const subtractTool = tool(({ a, b }) => {
  return subtract(a, b);
}, {
  name: 'Subtract',
  description: 'Subtracts two numbers and returns the subtraction',
  schema: z.object({
    a: z.number().describe('the first number'),
    b: z.number().describe('the second number'),
  }),
});

