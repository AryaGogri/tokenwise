
# Model Quality Tiers

Last reviewed: 2026-12-17

## Quality Levels

- High: Must stay frontier.
- Medium: Good enough is fine.
- Low: Cheapest that works.

These classifications are task-specific engineering
estimates based on provider documentation.
They do not guarantee equivalent output quality.

## Task Groups

- Simple: Classification and data extraction.
- General: Summarization, customer support, content
  generation, translation and RAG/Q&A.
- Complex: Coding, reasoning and agentic workflows.

## Model Classifications

| Model | High | Medium | Low |
|---|---|---|---|
| GPT-6.3 Astra | Simple, General, Complex | — | — |
| GPT-6.2 Sol | — | Simple, General, Complex | — |
| GPT-6.1 Terra | — | Simple, Summarization, Coding | Other General tasks, Reasoning |
| GPT-6 Luna | — | — | Simple, Customer support, Coding |
| Claude Opus 5.5 | Coding, Agentic | Simple, General, Reasoning | — |
| Claude Sonnet 5.5 | — | Simple, General, Complex | — |
| Claude Haiku 5.5 | — | Simple | Summarization, Customer support |
| Gemini 4 Carbon | Reasoning, Coding, Agentic, RAG/Q&A | Simple, Other General tasks | — |
| Gemini 4 Neon | — | Simple, General, Complex | — |
| Gemini 3.5 Flash-Lite | — | — | Simple, Translation, Agentic |
| Mistral Large 4 | — | Simple, General, Complex | — |
| Mistral Small 4 | — | Simple, Coding, Reasoning | General |
| Ministral 3 8B | — | — | Simple, Customer support, Summarization |
| DeepSeek V4 Pro | — | Simple, Complex | General |
| DeepSeek V4.1 Flash | — | Coding, Agentic | Simple, General, Reasoning |
| Muse Spark Open | — | Coding, Agentic, Extraction | Summarization, RAG/Q&A |
| NVIDIA Nemotron 3.5 Super VL | — | Extraction, Summarization, RAG/Q&A, Agentic | Classification |
| Qwen 3.5 9B | — | — | Simple, Translation, Reasoning |

## Supporting Evidence

### OpenAI

https://developers.openai.com/api/docs/guides/model-selection

Provider guidance distinguishes complex reasoning
and coding from routine, repeatable tasks.

### Anthropic

https://platform.claude.com/docs/en/models/overview

The published model descriptions distinguish
advanced coding, general-purpose performance,
classification and extraction workloads.

### Google Gemini

https://aistudio.google.com/models/carbon
https://aistudio.google.com/models/neon
https://aistudio.google.com/docs/pricing

Model descriptions distinguish complex reasoning
from general and high-volume processing.

### Mistral

https://docs.mistral.ai/models

The model catalogue describes general reasoning,
coding and efficient smaller model capabilities.

### DeepSeek

https://api-docs.deepseek.com/updates/
https://api-docs.deepseek.com/news/news261214/

Provider reports describe coding, reasoning and
agentic workflow improvements.

### Together AI

https://www.together.ai/blog/meta-muse-spark-open
https://www.together.ai/models/nemotron-3-5-super-vl
https://www.together.ai/models/qwen3-5-9b

Model documentation supports coding, extraction,
document processing and reasoning use cases.

## Recommendation Policy

1. Match the selected task type.
2. Respect the minimum quality requirement.
3. Exclude unsupported task-model combinations.
4. Calculate costs using the pricing catalogue.
5. Return up to three cheaper alternatives.
6. Evaluate alternatives on representative prompts
   before migration.

## Limitations

- Quality classifications involve engineering judgment.
- No independent quality evaluation has been run.
- Tokenization may differ across models.
- Recommendations currently use a conservative
  combined token limit of 32,768 and output limit
  of 8,192 tokens.
- Unclassified tasks receive no model substitutions.
- The catalogue requires a final availability and
  model coverage review before submission.
