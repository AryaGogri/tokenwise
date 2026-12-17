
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
