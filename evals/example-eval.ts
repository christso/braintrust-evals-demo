/**
 * Braintrust eval: Claude Code CLI as the harness, OpenRouter as the judge.
 *
 * Run with:
 *   bunx braintrust eval evals/example-eval.ts
 *
 * Traces appear at: https://www.braintrust.dev/app
 */

import { Eval } from "braintrust";
import { Factuality } from "autoevals";
import { spawn } from "child_process";

const TIMEOUT_MS = 60_000;

async function runClaudeCode(prompt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const env = { ...process.env };
    delete env.CLAUDECODE;

    const child = spawn("claude", ["-p", prompt, "--output-format", "text"], {
      env,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (d: Buffer) => (stdout += d.toString()));
    child.stderr.on("data", (d: Buffer) => (stderr += d.toString()));

    const timer = setTimeout(() => {
      child.kill("SIGTERM");
      reject(new Error(`claude -p timed out after ${TIMEOUT_MS}ms`));
    }, TIMEOUT_MS);

    child.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        reject(new Error(`claude exited ${code}: ${stderr}`));
      } else {
        resolve(stdout.trim());
      }
    });
  });
}

Eval("claude-code-eval", {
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
    return await runClaudeCode(input);
  },
  scores: [
    (args: { input: string; output: string; expected: string }) =>
      Factuality({ ...args, model: "openai/gpt-5-mini" }),
  ],
  maxConcurrency: 1, // sequential to avoid contention
});
