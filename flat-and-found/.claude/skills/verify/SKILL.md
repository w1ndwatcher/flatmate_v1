---
name: verify
description: Use after code changes and before any commit.
---
1. Run `npx tsc --noEmit`.
2. Run `npm run lint`.
3. Run tests if a test script exists.
4. Fix failures, then say what still needs testing on a phone.