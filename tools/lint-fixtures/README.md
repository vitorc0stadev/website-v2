# ESLint fixture cases

Each folder under `cases/` intentionally violates one or more project ESLint rules.

Run:

```bash
pnpm lint:fixtures
```

The script expects every case to **fail** ESLint. Included in `pnpm check` / CI.
