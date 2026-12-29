# Raccode vs CodeRabbit Security PR Review Benchmark

This public repository contains a controlled, synthetic security benchmark PR used to compare automated PR security reviewers (Raccode and CodeRabbit) on the exact same diff.

- **16 seeded vulnerabilities** across JavaScript/TypeScript, Python, SQL, and CI configs.
- **4 clean control files** with safe patterns to measure false positive rate.
- All code is synthetic and intentionally vulnerable on the PR branch for benchmarking purposes only.
