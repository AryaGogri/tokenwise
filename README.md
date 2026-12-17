
# TokenWise

### Spend less. Build smarter.

TokenWise is an intelligent LLM cost optimization
platform designed for developers, engineering leads
and startup founders. It analyzes AI workloads,
compares model pricing and recommends strategies
to reduce API spending.

## Development Status

- Day 1: Project foundation and workload input
- Day 2: Cost optimization engine and results dashboard
- Day 3: AI-powered workload intake — upcoming
- Day 4: Backend and report sharing — upcoming
- Day 5: Testing and deployment — upcoming
- Day 6: Final documentation and submission — upcoming

## Features

### Workload Management

- Multiple workload support
- Six AI provider categories
- 18-model pricing catalogue
- Configurable token usage and request volumes
- Task-specific quality requirements
- Runtime validation using Zod
- Browser-based draft persistence

### Cost Optimization

- Deterministic token cost calculations
- Monthly and annual spending estimates
- Quality-aware model recommendations
- Prompt caching optimization
- Batch pricing optimization
- Intelligent routing scenarios
- Hypothetical committed-capacity discounts
- Prevention of double-counted savings

### Results Dashboard

- Current and optimized monthly costs
- Estimated annual savings
- Percentage cost reduction
- Monthly spending comparison charts
- Savings breakdown by optimization strategy
- Per-workload recommendations
- Alternative routing scenarios
- Transparent assumptions and limitations

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Responsive styling |
| Zod | Runtime validation |
| Lucide React | Icons |
| Vitest | Automated testing |
| GitHub Codespaces | Development environment |

### Planned Integrations

- Gemini API
- Supabase PostgreSQL
- Resend
- Distributed rate limiting
- Vercel

## Getting Started

### Clone the repository

git clone https://github.com/AryaGogri/tokenwise.git

cd tokenwise

### Install dependencies

npm install

### Run locally

npm run dev

Open http://localhost:3000

### Run automated tests

npm test

### Verify code quality

npm run lint

npm run typecheck

### Production build

npm run build

## Tests

The project currently contains 32 automated tests
covering baseline calculations, model recommendations,
discount strategies and combined optimization.

## Engineering Decisions

1. Next.js was chosen to support frontend and
   backend functionality in one repository.

2. TypeScript and Zod provide compile-time and
   runtime data validation.

3. Deterministic functions handle cost calculations
   instead of relying on AI-generated arithmetic.

4. Optimization strategies are evaluated together
   to prevent double-counted savings.

5. GitHub Codespaces was chosen after Windows
   Application Control blocked native build tools.

## Documentation

- ARCHITECTURE.md
- BUILD_LOG.md
- PRICING_SOURCES.md
- MODEL_TIERS.md
- TESTS.md

## Limitations

All savings are estimates based on catalogue pricing,
assumed cache hit rates and workload characteristics.

Model quality tiers are provisional estimates and
should be validated on representative prompts.

Meterline's 20% committed-capacity discount is a
hypothetical assumption specified in the assignment.

## Deployment

Pending deployment.

## Screenshots and Demo

To be added before final submission.

## Author

Arya Gogri

Built for the Credex Web Development Internship
Round 1 assignment.
