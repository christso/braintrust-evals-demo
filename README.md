# Braintrust Evals Demo

Evaluate Claude Code CLI using Braintrust, with OpenRouter as the LLM judge.

## Architecture

```
Claude Code CLI (harness)  →  produces output
                                  ↓
OpenRouter LLM judge       →  scores the output (via autoevals)
                                  ↓
Braintrust dashboard       →  traces & results
```

## Setup

```bash
bun install
cp .env.example .env
# Fill in BRAINTRUST_API_KEY and OPENAI_API_KEY (OpenRouter key)
```

## Run

```bash
bunx braintrust eval evals/example-eval.ts
```

View results at https://www.braintrust.dev/app
