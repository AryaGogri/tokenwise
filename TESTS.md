
# TokenWise Automated Tests

## Test Framework

Vitest is used to test the deterministic cost
calculation and recommendation engine.

## Running Tests

npm test

## Test Coverage

### tests/calculate.test.ts — 10 tests

- Token cost calculation
- Monthly cost calculation
- Annual cost calculation
- Multiple workload aggregation
- Zero output tokens
- Savings calculation
- Negative token rejection
- Unknown model rejection
- Unsupported long-context pricing
- Zero-cost percentage handling

### tests/recommend.test.ts — 6 tests

- Cheaper model recommendations
- Minimum quality filtering
- Frontier quality restrictions
- Maximum three recommendations
- Unsupported task handling
- Context policy validation

### tests/discounts.test.ts — 8 tests

- Batch savings
- Net caching savings
- Minimum prefix eligibility
- Prevention of double counting
- Fully batched traffic
- Unsupported batch pricing
- Disabled discounts
- Committed capacity discount

### tests/optimize.test.ts — 8 tests

- Overall cost reduction
- Annual savings calculation
- Savings lever reconciliation
- Replacement and routing exclusivity
- Separate routing scenarios
- Committed-capacity calculation
- Multiple workload aggregation
- Non-negative optimized costs

## Total

32 cost engine and recommendation tests.

AI intake, API validation and security tests
will be added during subsequent development.

## Day 3 — AI Intake Validation

Test file: `tests/intake.test.ts`

| Test | Expected Result |
|---|---|
| Valid description | Accepted |
| Empty description | Rejected |
| Oversized description | Rejected |
| Valid AI output | Accepted |
| Unsupported model ID | Rejected |
| Negative token quantity | Rejected |
| Missing information | Null values accepted |
| Invalid inferred field | Rejected |
| More than five workloads | Rejected |

## Running Tests

npm test

## Additional Quality Checks

npm run lint

npm run typecheck

npm run build

## Manual Verification

- Single workload extraction.
- Multiple workload extraction.
- Editing AI-generated workloads.
- Manual calculator availability.
- Persistence after refreshing the page.
- Database budget reservation records.
- Rate limit and daily budget enforcement.

Record actual verification results before final submission.