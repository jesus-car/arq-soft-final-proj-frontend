# Skill Registry

**Generated**: 2026-05-07
**Mode**: engram

## User-Level Skills

### OpenCode Skills (`~/.config/opencode/skills/`)

| Skill | Trigger |
|-------|---------|
| `sdd-init` | Initialize SDD context |
| `sdd-explore` | Explore and investigate ideas |
| `sdd-propose` | Create change proposals |
| `sdd-spec` | Write specifications |
| `sdd-design` | Create technical designs |
| `sdd-tasks` | Break down into tasks |
| `sdd-apply` | Implement tasks |
| `sdd-verify` | Validate implementation |
| `sdd-archive` | Sync specs and archive |
| `sdd-onboard` | Full SDD walkthrough |
| `frontend-design` | Production-grade frontend UI |
| `go-testing` | Go testing patterns |
| `judgment-day` | Adversarial review |
| `skill-creator` | Create new skills |
| `branch-pr` | PR creation workflow |
| `issue-creation` | GitHub issue workflow |
| `zustand-5` | Zustand state management |
| `typescript` | TypeScript strict patterns |
| `tailwind-4` | Tailwind CSS 4 patterns |
| `spring-hexagonal` | Hexagonal architecture |
| `_shared` | Internal shared references |

### Claude Skills (`~/.claude/skills/`)

| Skill | Trigger |
|-------|---------|
| `react-19` | React 19 patterns + React Compiler |
| `angular-core` | Angular standalone, signals, zoneless |
| `angular-architecture` | Angular project structure |
| `angular-forms` | Angular forms (signal/reactive) |
| `angular-performance` | Angular performance (@defer, NgOptimizedImage) |
| `jira-epic` | Create Jira epics |
| `jira-task` | Create Jira tasks |
| `github-pr` | High-quality PR descriptions |
| `apply-code-template` | Apply code templates from Obsidian vault |
| `capture-code-template` | Save code as reusable template |
| `go-testing` | Go testing (Bubbletea TUI) |
| `zustand-5` | Zustand state management |
| `typescript` | TypeScript strict patterns |
| `tailwind-4` | Tailwind CSS 4 patterns |
| `spring-hexagonal` | Hexagonal architecture (Spring) |
| `skill-registry` | Update skill registry |

## Project Conventions

No agent conventions file detected (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, etc.).

## Recommended for React 19 + Vite Stack

| Priority | Skill | Why |
|----------|-------|-----|
| 1 | `react-19` | React 19 with hooks — no useMemo/useCallback needed |
| 2 | `typescript` | TypeScript strict patterns |
| 3 | `tailwind-4` | If using Tailwind for styling |
| 4 | `zustand-5` | If state management is needed |
| 5 | `frontend-design` | For UI design and components |
