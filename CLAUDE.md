# Claude AI Instructions

> **Note:** This file is a reference pointer to avoid documentation duplication.
> 
> For complete CLI tool instructions, see [.github/copilot-instructions.md](.github/copilot-instructions.md)

## Quick Reference

This repository uses a CLI tool for managing CAIP-19 contract metadata and icons.

**Main commands:**
- `npm run asset:set` - Add or update an asset
- `npm run asset:verify` - Verify asset files
- `npm run asset:list` - List assets in a namespace

**Before any commit, push or PR:** run `yarn network-icons:verify` and `yarn test`. Network icons (`network-icons/`) must not use SVG filter effects (drop shadows, blurs): they break in MetaMask Mobile, and `network-icons:verify` rejects them. A Claude Code hook (`.claude/settings.json`) runs that check on `git commit`, `git push` and `gh pr create`.

For detailed usage, parameters, examples, and workflow, refer to the canonical documentation in `.github/copilot-instructions.md`.
