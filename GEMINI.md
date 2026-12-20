# Santiago Olayo Portfolio (`santiago-jv`) — Gemini Context

This repository is the bilingual (`en`/`es`) Astro 7 personal engineering portfolio deployed at `https://www.santiago-jv.tech`. Read [AGENTS.md](./AGENTS.md) and [ARCHITECTURE.md](./ARCHITECTURE.md) as the canonical handbooks.

@AGENTS.md

## Quick Rules for Gemini

1. **Language policy**: Code, identifiers, types, commits, `CHANGELOG.md`, and docs are strictly **English**. Maintain 100% structural parity between `en` and `es` locales in `src/data/*.ts`. Zero AI em-dash (`—`) artifacts in user-facing copy.
2. **Design system & Modern Web Guidance**:
   - Reuse components in `src/components/` and Apple design tokens in `src/styles/globals.css`.
   - Follow the precedence order defined in [AGENTS.md](./AGENTS.md).
3. **Typed domain models**:
   - Keep `Locale`, `ThemeMode`, `SocialPlatform`, and content interfaces in `src/types/portfolio.ts`.
   - Route dynamic contact/social/domain URLs through `src/services/remote-config.ts` (never hardcode temporary domains when a remote-config field exists).
4. **Mandatory verification before finishing any code change**:
   ```bash
   npm run check
   npm test
   npm run build
   ```
5. **Git signing & releases**:
   - Always use SSH-signed commits (`git commit -S -m "..."`) and signed tags (`git tag -s vX.Y.Z -m "..."`).
   - Never use `--no-gpg-sign`.
   - Pushing a signed SemVer tag triggers `.github/workflows/release.yml` (automated English `CHANGELOG.md` + GitHub Release).

## Modular Rules & Runbooks

- [.agents/rules/architecture-and-solid.md](./.agents/rules/architecture-and-solid.md)
- [.agents/rules/git-signing-and-release.md](./.agents/rules/git-signing-and-release.md)
- [docs/RUNBOOKS.md](./docs/RUNBOOKS.md)
- CI Workflows: [.github/workflows/ci.yml](./.github/workflows/ci.yml), [.github/workflows/release.yml](./.github/workflows/release.yml)
