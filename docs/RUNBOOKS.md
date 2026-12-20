# Portfolio (`santiago-jv`) — Operational Runbooks

## 1. Local Setup & Quality Gate

```bash
npm ci
npm run dev          # http://localhost:4321
npm run check        # Astro + TypeScript diagnostics
npm test             # Node built-in test runner (test/*.test.ts)
npm run build        # Production bundle verification
```

## 2. Signed Commit & Deploy Workflow

```bash
git status -s
git add <explicit-paths>
git commit -S -m "feat(scope): summary"
git log -1 --show-signature
git push origin main
```

Vercel deploys `main` automatically to `https://www.santiago-jv.tech`.

## 3. Release Workflow (`vX.Y.Z`)

```bash
# Update package.json version first, then:
git add package.json package-lock.json
git commit -S -m "chore(release): vX.Y.Z"
git tag -s vX.Y.Z -m "Release vX.Y.Z: <summary>"
git push origin main vX.Y.Z
```

`.github/workflows/release.yml` generates the English `CHANGELOG.md` entry and GitHub Release.

## 4. Troubleshooting

- **CSP blocking analytics or config**: Check `vercel.json` `Content-Security-Policy` directives (`script-src`, `connect-src`).
- **Bilingual parity test failure**: Ensure `en` and `es` objects in `src/data/portfolio-content.ts`, `integrations-content.ts`, and `mcp-content.ts` have identical structure and zero em-dashes (`—`).
