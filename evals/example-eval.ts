/**
 * Example Braintrust eval using Claude as both the model and LLM judge.
 *
 * Run with:
 *   bunx braintrust eval evals/example-eval.ts
 *
 * Traces appear at: https://www.braintrust.dev/app
 */

import Anthropic from "@anthropic-ai/sdk";
import { Eval } from "braintrust";
import { Factuality } from "autoevals";

const client = new Anthropic();
const MODEL = "claude-sonnet-4-20250514";

Eval("claude-qa-eval", {
  data: () => [
    {
      input: "What is the capital of France?",
      expected: "Paris is the capital of France.",
    },
    {
      input: "Explain what an LLM is in one sentence.",
      expected:
        "A large language model (LLM) is a neural network trained on vast amounts of text data to understand and generate human language.",
    },
    {
      input: "What are the three primary colors?",
      expected: "The three primary colors are red, blue, and yellow.",
    },
  ],
  task: async (input: string) => {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      messages: [{ role: "user", content: input }],
    });
    const block = response.content[0];
    return block?.type === "text" ? block.text : "";
  },
  scores: [Factuality],
});
