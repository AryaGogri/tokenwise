# TokenWise

### Spend less. Build smarter.

TokenWise is an intelligent LLM cost optimization
platform designed for developers, engineering leads
and startup founders. It analyzes AI workloads,
compares model pricing and recommends strategies
to reduce API spending. Users can configure workloads
manually or describe their AI usage in natural language.

## Development Status

| Day | Date | Milestone | Status |
|---|---|---|---|
| Day 1 | 2026-12-16 | Project foundation and workload input | Completed |
| Day 2 | 2026-12-17 | Cost optimization engine and results dashboard | Completed |
| Day 3 | 2026-12-18 | AI-powered workload intake and backend security | Implemented |
| Day 4 | Upcoming | Report sharing, lead capture and email integration | Pending |
| Day 5 | Upcoming | Testing, deployment and business documentation | Pending |
| Day 6 | Upcoming | Final review, demonstration and submission | Pending |

## Features

### Workload Management

- Multiple workload support
- Six AI provider categories
- 18-model pricing catalogue
- Configurable token usage and request volumes
- Task-specific quality requirements
- Runtime validation using Zod
- Browser-based draft persistence
- Editable workload configurations

### AI-Powered Workload Intake

- Natural language workload descriptions
- Google Gemini API integration
- Structured JSON workload extraction
- Multiple workload extraction from a single description
- Supported model identification
- Detection of missing workload information
- Identification of AI-inferred fields
- Editable AI-generated workload review
- Human confirmation before cost calculations
- Manual input fallback when AI extraction is unavailable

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

### Backend Security

- Server-side API credential management
- Supabase PostgreSQL integration
- Database-backed API rate limiting
- Atomic daily budget reservations
- Maximum $5 daily AI budget reservation
- Hashed IP identifiers using HMAC-SHA256
- Row Level Security
- Maximum AI description length of 2,000 characters
- Structured input and output validation
- API error handling
- Manual calculator fallback

## How TokenWise Works

1. Users describe their AI workloads manually or
   through natural language.

2. Gemini extracts structured workload information
   when AI-powered input is selected.

3. Zod validates the extracted information.

4. Users review, edit and confirm workload details.

5. The deterministic cost engine calculates baseline
   monthly and annual spending.

6. The optimization engine evaluates alternative
   models, caching, batching and routing strategies.

7. The results dashboard displays potential savings,
   recommendations and optimization assumptions.

## Supported AI Providers

- OpenAI
- Anthropic
- Google
- Mistral
- DeepSeek
- Hosted Open Models

Pricing information and official references are
documented in `PRICING_SOURCES.md`.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Responsive styling |
| Zod | Runtime input and output validation |
| Lucide React | Icons |
| Recharts | Data visualization |
| Google Gemini API | Natural language workload extraction |
| Supabase | Persistent backend storage |
| PostgreSQL | Database and atomic budget management |
| Node.js Crypto | Secure IP identifier hashing |
| Vitest | Automated testing |
| GitHub Codespaces | Cloud development environment |
| Git and GitHub | Version control |

### Planned Integrations

- Resend for automated report emails
- Persistent optimization report storage
- Public report sharing
- Customer lead capture
- Dynamic social sharing metadata
- Vercel deployment
- Additional production security verification

## Project Architecture

```mermaid
flowchart TD
    A[User] --> B[TokenWise Calculator]
    B --> C[Manual Workload Input]
    B --> D[Natural Language Input]

    D --> E[Next.js API Route]
    E --> F[Input Validation]
    F --> G[Supabase Security Check]

    G --> H{Request Allowed?}
    H -->|Yes| I[Gemini API]
    H -->|No| C

    I --> J[Structured JSON Response]
    J --> K[Zod Output Validation]
    K --> L[Editable Workload Review]

    C --> M[Validated Workloads]
    L --> M

    M --> N[Deterministic Cost Engine]
    N --> O[Optimization Engine]
    O --> P[Results Dashboard]
```

## Getting Started

### Prerequisites

- Node.js 24 recommended for the development environment
- npm
- Git
- Google Gemini API key for AI-powered intake
- Supabase project for backend security

The manual calculator does not require a Gemini API key.

### Clone the repository

```bash
git clone https://github.com/AryaGogri/tokenwise.git
cd tokenwise
```

### Install dependencies

```bash
npm install
```

### Configure Environment Variables

If `.env.local` does not already exist, create it
using the provided environment template.

```bash
cp .env.example .env.local
```

Configure the following variables:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
AI_DAILY_BUDGET_USD=5

SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key

IP_HASH_SECRET=your_generated_secret
```

### Environment Variable Reference

| Variable | Purpose |
|---|---|
| GEMINI_API_KEY | Authenticates Gemini API requests |
| GEMINI_MODEL | Specifies the supported extraction model |
| AI_DAILY_BUDGET_USD | Configures the maximum daily budget reservation |
| SUPABASE_URL | Connects the application to Supabase |
| SUPABASE_SECRET_KEY | Authorizes server-side database operations |
| IP_HASH_SECRET | Hashes IP identifiers for rate limiting |

Generate a secure IP hashing secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Never commit `.env.local` or expose secret keys
in client-side application code.

### Configure Supabase

1. Create a Supabase project.
2. Open the Supabase SQL Editor.
3. Run the SQL migration located at:

```text
supabase/migrations/001_ai_security.sql
```

The migration creates:

- AI daily budget table
- API rate-limit table
- Atomic request reservation function
- Row Level Security configuration
- Restricted database function permissions

### Run Locally

```bash
npm run dev
```

Open:

http://localhost:3000

### Run Automated Tests

```bash
npm test
```

### Verify Code Quality

```bash
npm run lint
npm run typecheck
```

### Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Example AI Workload Description

```text
We use GPT-6.2 Sol for customer support with
100,000 monthly requests, 1,500 input tokens
and 500 output tokens per request.

Approximately 30% of our prompts contain repeated
prefixes, and 20% of requests can be processed in
batches. Our quality requirement is medium.
```

TokenWise extracts the relevant workload information
and presents editable fields for user confirmation
before performing cost calculations.

## API Reference

### POST /api/intake

Extracts structured workload information from a
natural language description.

Example request:

```json
{
  "description": "We use GPT-6.2 Sol for customer support with 100000 monthly requests, 1500 input tokens and 500 output tokens per request."
}
```

The endpoint performs:

1. Request size validation
2. Description validation
3. API rate-limit verification
4. Daily budget reservation
5. Gemini structured output generation
6. AI response validation

Successful requests return validated workload data.

Failed requests return an appropriate error message
and allow users to continue with manual input.

## AI API Spending Protection

| Protection | Configuration |
|---|---|
| Maximum description length | 2,000 characters |
| Fixed-minute rate limit | 3 requests per IP |
| Maximum daily budget reservation | $5 USD |
| Conservative reservation per request | $0.50 USD |
| Maximum AI requests per UTC day | 10 |
| IP storage | HMAC-SHA256 identifiers |
| AI model | Gemini 3.5 Flash-Lite |

Budget reservations are performed before requests
are sent to Gemini.

The reservation mechanism uses atomic database
operations to prevent concurrent requests from
exceeding the configured application budget.

The development environment uses a shared
rate-limit bucket. Production IP-based limiting
depends on trusted hosting platform headers.

Reserved amounts are conservative estimates and
do not represent actual Gemini billing charges.

The application's spending controls do not cover
other services using the same Gemini API key.

## Testing

The planned automated test suite contains 41 tests
across the following categories:

| Test Category | Tests |
|---|---:|
| Baseline cost calculations | 10 |
| Model recommendations | 6 |
| Discount strategies | 8 |
| Combined optimization | 8 |
| AI intake validation | 9 |
| Total | 41 |

The tests cover:

- Input and output token pricing
- Monthly and annual calculations
- Model compatibility
- Task-specific recommendations
- Prompt caching
- Batch processing
- Routing scenarios
- Prevention of double-counted savings
- Natural language request validation
- Unsupported model rejection
- Invalid AI-generated output
- Missing workload information

Run `npm test` to verify the current test count
and results.

Additional end-to-end security and deployment
verification will be performed before submission.

Detailed test documentation is available in
`TESTS.md`.

## Engineering Decisions and Trade-offs

### 1. Full-Stack Next.js Architecture

Next.js was selected to support frontend and backend
functionality within a single repository, reducing
initial infrastructure complexity.

### 2. TypeScript and Zod Validation

TypeScript provides compile-time type safety, while
Zod validates untrusted runtime data and AI responses.

This introduces additional validation code but
improves reliability.

### 3. Deterministic Calculations

The LLM is responsible only for extracting workload
information.

Cost calculations are implemented using deterministic
functions to improve accuracy, reproducibility and
testability.

### 4. Combined Optimization Strategies

Model replacement, caching, batching and routing
strategies are evaluated together to prevent
double-counted savings.

This increases implementation complexity but provides
more realistic optimization estimates.

### 5. GitHub Codespaces Development

GitHub Codespaces was selected after Windows
Application Control blocked native build tools
required by the local development environment.

### 6. Persistent Database Rate Limiting

Supabase was selected instead of relying exclusively
on in-memory counters.

Persistent database records support spending protection
across server restarts and concurrent requests.

### 7. Conservative AI Budget Reservations

The application reserves a conservative amount before
each AI request.

This limits AI request volume during the demonstration
but prioritizes predictable API spending.

### 8. Human-in-the-Loop AI Extraction

AI-generated workload information must be reviewed
and confirmed by the user.

This adds a review step but reduces the risk of
incorrect workload assumptions affecting recommendations.

## Project Structure

```text
tokenwise/
├── app/
│   ├── api/
│   │   └── intake/
│   │       └── route.ts
│   ├── calculator/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── calculator/
│   │   ├── ai-intake.tsx
│   │   └── workload-form.tsx
│   ├── layout/
│   └── results/
├── data/
│   ├── models.ts
│   └── model-capabilities.ts
├── lib/
│   ├── ai/
│   │   └── intake-prompt.ts
│   ├── engine/
│   │   ├── calculate.ts
│   │   ├── recommend.ts
│   │   ├── discounts.ts
│   │   └── optimize.ts
│   └── validation/
│       ├── workload.ts
│       └── intake.ts
├── supabase/
│   └── migrations/
│       └── 001_ai_security.sql
├── tests/
│   ├── calculate.test.ts
│   ├── recommend.test.ts
│   ├── discounts.test.ts
│   ├── optimize.test.ts
│   └── intake.test.ts
├── types/
│   └── workload.ts
├── .env.example
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── TESTS.md
└── README.md
```

## Documentation

| Document | Purpose |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | System design and architecture |
| [BUILD_LOG.md](BUILD_LOG.md) | Daily development progress |
| [PRICING_SOURCES.md](PRICING_SOURCES.md) | Official pricing references |
| [MODEL_TIERS.md](MODEL_TIERS.md) | Model capabilities and quality assumptions |
| [PROMPTS.md](PROMPTS.md) | AI prompts and structured extraction |
| [TESTS.md](TESTS.md) | Automated and manual testing documentation |

## Limitations

- All savings are estimates based on catalogue pricing,
  assumed cache hit rates and workload characteristics.

- Model quality tiers are provisional estimates and
  should be validated using representative prompts.

- AI-generated workload information may contain missing
  or inaccurate values and requires human review.

- Provider pricing and model availability may change.

- Actual API charges may vary depending on provider
  policies, token usage and pricing conditions.

- The conservative daily budget reservation mechanism
  limits the number of AI extraction requests.

- Meterline's 20% committed-capacity discount is a
  hypothetical assumption specified in the assignment.

- Report sharing, email delivery and customer lead
  capture are planned for subsequent development.

## AI-Assisted Development

AI tools were used to assist with implementation
planning, code generation, debugging, test preparation
and technical documentation.

Generated code and recommendations require developer
review, testing and verification before submission.

## Development Roadmap

- [x] Day 1 — Project foundation and workload input
- [x] Day 2 — Cost optimization engine and dashboard
- [x] Day 3 — AI-powered workload intake implementation
- [ ] Day 4 — Shareable reports, lead capture and emails
- [ ] Day 5 — Deployment, testing and business strategy
- [ ] Day 6 — Final documentation, demo and submission

## Deployment

Production deployment is planned using Vercel.

Live application URL: Pending deployment.

## Screenshots and Demo

The following will be added before final submission:

- Landing page screenshot
- AI-powered workload calculator screenshot
- Optimization results dashboard screenshot
- Application demonstration video
- Live deployed application link

## Author

**Arya Gogri**

B.Tech — Information Technology

GitHub: https://github.com/AryaGogri

Built for the Credex Web Development Internship
Round 1 assignment.