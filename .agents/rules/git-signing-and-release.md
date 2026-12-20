# Git Signing & Release Rules (`santiago-jv`)

1. **Mandatory SSH signing**:
   - Commit with `git commit -S -m "<type>(<scope>): <summary>"`.
   - Tag releases with `git tag -s vX.Y.Z -m "Release vX.Y.Z: <summary>"`.
   - Verify signature with `git log -1 --show-signature` (`Good "git" signature`).
   - Never pass `--no-gpg-sign`.
2. **Co-author trailer**:
   - Append `Co-authored-by: Gemini (Antigravity) <176961590+gemini-code-assist[bot]@users.noreply.github.com>` when committing agent-authored changes.
3. **Conventional commits & English changelog**:
   - All commit messages and `CHANGELOG.md` entries must be in English.
   - Pushing a signed `vX.Y.Z` tag runs `.github/workflows/release.yml` automatically.
