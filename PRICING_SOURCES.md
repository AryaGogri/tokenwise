
# Pricing Sources

Last checked: 2026-12-16

All prices are in USD per million tokens.

## OpenAI

Official source:
https://developers.openai.com/api/docs/pricing

| Model | Input | Output | Cached input | Batch input | Batch output |
|---|---:|---:|---:|---:|---:|
| GPT-6.3 Astra | $8 | $40 | $0.40 | $4 | $20 |
| GPT-6.2 Sol | $2 | $10 | $0.10 | $1 | $5 |
| GPT-6.1 Terra | $1 | $5 | $0.05 | $0.50 | $2.50 |
| GPT-6 Luna | $0.10 | $0.50 | $0.01 | $0.05 | $0.25 |

Checked: 2026-12-16

Standard short-context pricing is used.
Long-context pricing and cache-write fees may apply.

## Anthropic

Official source:
https://platform.claude.com/docs/en/about-claude/pricing

| Model | Input | Output | Cached input | Batch input | Batch output |
|---|---:|---:|---:|---:|---:|
| Claude Opus 5.5 | $4 | $20 | $0.20 | $2 | $10 |
| Claude Sonnet 5.5 | $2 | $10 | $0.10 | $1 | $5 |
| Claude Haiku 5.5 | $0.10 | $0.50 | $0.01 | $0.05 | $0.25 |

Checked: 2026-12-16

Claude Haiku pricing shown applies to prompts
of up to 100,000 tokens. Cache-write costs
must also be considered.

## Google Gemini

Official source:
https://ai.google.dev/gemini-api/docs/pricing

| Model | Input | Output | Cached input | Batch input | Batch output |
|---|---:|---:|---:|---:|---:|
| Gemini 4 Carbon | $4 | $20 | $0.20 | $2 | $10 |
| Gemini 4 Neon | $3 | $15 | $0.15 | $1.50 | $7.50 |
| Gemini 3.5 Flash-Lite | $0.30 | $2.50 | $0.03 | $0.15 | $1.25 |

Checked: 2026-12-16

Explicit context caching may incur storage charges.

## Mistral AI

Official source:
https://docs.mistral.ai/inference/pricing

| Model | Input | Output | Cached input |
|---|---:|---:|---:|
| Mistral Large 4 | $0.70 | $2.10 | $0.07 |
| Mistral Small 4 | $0.15 | $0.60 | Not included |
| Ministral 3 8B | $0.15 | $0.15 | Not included |

Checked: 2026-12-16

Unverified discount rates are excluded from the engine.

## DeepSeek

Official source:
https://api-docs.deepseek.com/quick_start/pricing/

| Model | Input | Output | Cached input |
|---|---:|---:|---:|
| DeepSeek V4 Pro | $1.32 | $3.96 | $0.044 |
| DeepSeek V4.1 Flash | $0.30 | $1.20 | $0.006 |

Checked: 2026-12-16

Conservative peak-hour pricing is used.
The direct API currently lists two distinct models.

## Hosted Open-Weight Models — Together AI

Official source:
https://www.together.ai/pricing

| Model | Input | Output | Cached input |
|---|---:|---:|---:|
| Muse Spark Open 816B A42B | $1.25 | $4.25 | $0.15 |
| NVIDIA Nemotron 3.5 Super VL | $0.15 | $0.50 | $0.02 |
| Qwen 3.5 9B | $0.17 | $0.25 | Not included |

Checked: 2026-12-16

## Pricing Methodology

- All prices represent paid API token rates.
- Temporary promotional discounts are excluded.
- Missing discount rates remain undefined.
- Cache-read rates are not equivalent to net savings.
- Token counts may vary between model tokenizers.
- Taxes and additional tool charges are excluded.
- Context-dependent prices must be respected.

## Meterline Committed Capacity

An assumed flat 20% discount is specified in the
assignment brief.

This is a hypothetical commercial assumption,
not a published provider discount.

## Limitations

Pricing can change over time. All rates must be
rechecked before final submission.

Provider-specific cache-write charges, storage fees
and context limits must be accounted for before
generating applicable savings estimates.
