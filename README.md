# Braintrust Evals Demo

Run evals with Claude as the harness, sending traces to Braintrust.

## Setup

```bash
bun install
cp .env.example .env
# Fill in BRAINTRUST_API_KEY and ANTHROPIC_API_KEY
```

## Run

```bash
bunx braintrust eval evals/example-eval.ts
```

View results at https://www.braintrust.dev/app
