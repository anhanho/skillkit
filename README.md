# skillkit

The package manager for AI agent skills.

Search, install, and share [SKILL.md](https://agentskills.io) packages across Claude Code, Cursor, Copilot, Codex, and 5 more agents.

```bash
npx skillkit search "react testing"
npx skillkit install test-driven-development
npx skillkit pack use "solo-founder"
```

## Why

SKILL.md is becoming the universal standard for teaching AI agents new capabilities. Over 1,200 skills exist across 9+ supported agents. But there's no `npm install` for skills.

You find skills by googling. You install them by copy-pasting files. You share them by linking repos.

skillkit fixes that.

## Install

```bash
npm install -g skillkit
```

Or use without installing:

```bash
npx skillkit <command>
```

## Commands

### Search

Find skills across the registry.

```bash
sk search "testing"
sk search "react"
sk search "debugging"
```

### Install

Install a skill to your agent.

```bash
sk install test-driven-development
sk install ui-ux-pro-max --agent cursor
sk install vercel-react-best-practices --local
```

Options:
- `--agent <name>` — Target agent (`claude-code`, `cursor`, `copilot`, `codex`, `opencode`). Default: `claude-code`
- `--local` — Install to project-level instead of user-level
- `--global` — Install to user-level (default)

### Init

Scan your project and get skill recommendations.

```bash
cd my-project
sk init
```

Detects your stack from `package.json`, `Cargo.toml`, `go.mod`, `pyproject.toml` and recommends matching skills.

### Starter Packs

Curated skill collections. Install everything you need in one command.

```bash
sk pack list                    # Browse packs
sk pack use "solo-founder"      # Install a pack
sk pack use "react-beast"       # Another pack
```

Available packs:

| Pack | Skills | For |
|------|--------|-----|
| `solo-founder` | TDD, debugging, React best practices | Ship fast, solo |
| `react-beast` | React/Next.js optimization, UI/UX design | Frontend heavy |

### List

Show installed skills.

```bash
sk list
```

## Supported Agents

| Agent | Status | Skill Path |
|-------|--------|------------|
| Claude Code | Supported | `~/.claude/skills/` |
| Cursor | Supported | `~/.cursor/skills/` |
| GitHub Copilot | Supported | `~/.github/skills/` |
| OpenAI Codex | Supported | `~/.codex/skills/` |
| OpenCode | Supported | `~/.opencode/skills/` |
| Goose | Planned | — |
| Amp | Planned | — |
| Kiro | Planned | — |

## Registry

Skills are indexed from public GitHub repositories. The registry is a [JSON file](https://github.com/skillkit-dev/registry) updated regularly.

### Publishing a Skill

```bash
sk publish ./my-skill
```

Your skill needs a `SKILL.md` with frontmatter:

```yaml
---
name: my-skill
description: What this skill does
---
```

## How It Works

1. **Registry** — A JSON index mapping skill names to source repos + metadata
2. **Search** — Fuzzy match against name, description, and tags
3. **Install** — Fetch `SKILL.md` from source → copy to agent's skill directory
4. **Packs** — Named collections of skills, installed in one command

No runtime. No daemon. No config files required. Just a CLI that puts files where they belong.

## Development

```bash
git clone https://github.com/skillkit-dev/skillkit
cd skillkit
npm install
npm run dev -- --help        # Run in dev mode
npm run build                # Build with esbuild
npm run lint                 # Type check
npm test                     # Run tests
```

## License

MIT
