
# TokenWise — System Architecture

## Overview

TokenWise is a Next.js and TypeScript application
designed to analyze LLM workloads and identify
cost optimization opportunities using deterministic
calculation logic.

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[Manual Workload Form]
    C <--> D[Browser Local Storage]
    C --> E[Zod Validation]
    E --> F[Baseline Cost Engine]
    G[Model Pricing Catalogue] --> F
    H[Model Quality Profiles] --> I[Recommendation Engine]
    F --> I
    I --> J[Combined Optimization Engine]
    J --> K[Model Replacement or Routing]
    K --> L[Caching and Batch Optimization]
    L --> M[Committed Capacity Scenario]
    M --> N[Results Dashboard]
    B -. Planned .-> O[AI Intake API]
    O -. Planned .-> P[Gemini API]
    P -. Planned .-> E
    N -. Planned .-> Q[Lead Capture API]
    Q -. Planned .-> R[Supabase]
    Q -. Planned .-> S[Resend]
    R -. Planned .-> T[Public Reports]
```

## Application Layers

### Presentation Layer

The application uses React, Next.js and Tailwind CSS
to provide a responsive landing page, workload
input interface and results dashboard.

### Validation Layer

Zod validates workload data, numeric ranges,
task types and quality requirements.

### Pricing Layer

The pricing catalogue contains model identifiers,
provider categories, token prices, supported
discount rates and official source references.

### Recommendation Layer

Model capability profiles classify models according
to task-specific quality estimates.

Recommendations are filtered by:

- Task compatibility
- Minimum quality requirement
- Estimated model cost
- Application recommendation limits

### Cost Engine

The deterministic cost engine calculates baseline
monthly and annual spending using token prices.

The core formula is:

Monthly cost =
Monthly requests ×
((Input tokens × Input price) +
(Output tokens × Output price)) / 1,000,000

### Optimization Engine

The engine evaluates three competing scenarios:

1. Keep the current model.
2. Replace the current model.
3. Route suitable traffic to a smaller model.

Caching and batch pricing are evaluated for each
eligible scenario.

The lowest estimated technical cost is selected.
A separate hypothetical committed-capacity
scenario applies a further 20% discount.

## Double-Counting Prevention

- Replacement and routing savings are treated
  as competing scenarios.
- Batch and cached real-time traffic are separated.
- Pricing discounts use the selected model's rates.
- Committed capacity is evaluated on remaining cost.
- Automated tests reconcile individual savings
  contributions with total savings.

## Assumptions

- Estimated cache hit rate: 80%.
- Estimated routing share: 30%.
- Hypothetical committed discount: 20%.
- Token volumes remain unchanged across models.
- Model quality estimates require workload-specific
  evaluation before migration.

## Development Progress

### Day 1

Implemented:
- Development environment
- Responsive landing page
- Navigation and footer
- Workload management
- Pricing catalogue
- Validation schema
- Browser persistence

### Day 2

Implemented:
- Baseline cost engine
- Model capability profiles
- Model recommendations
- Caching and batch optimization
- Routing scenarios
- Combined optimization engine
- Results dashboard
- Automated cost engine tests

## Planned AI Integration

Gemini will convert plain-English descriptions
into structured workload data.

AI-generated data will be validated and presented
for user review before deterministic calculation.

## Planned Security Controls

- Server-side API key handling
- Runtime validation
- Per-IP rate limiting
- Maximum input length
- Bounded model output tokens
- Request timeouts
- Hard daily API spending cap

## Planned Backend

Supabase will store reports and leads.

Resend will send transactional emails.

Public reports will exclude personal information
and provide unique shareable URLs.

## Future Scalability

To support 10,000 reports per day:

- Use distributed rate limiting.
- Keep calculations stateless.
- Add database indexes.
- Process transactional emails asynchronously.
- Monitor API usage, failures and latency.
- Maintain versioned pricing catalogues.
- Cache reusable metadata.

## Current Limitations

The AI intake, backend, public reports and
production deployment are not implemented yet.

Individual provider context limits and model
quality classifications require further review.
