# Agent Working Rules

## Session Context

Start with `README.md` — it is this repo's table of contents: what the repo is, the six-repo Edviro ecosystem, and where the docs live (Notion via the Notion MCP; the Monoid "Edviro Architecture" canvas maps component relationships).

## Specs, Decisions and the Changelog Live in edviro-specs

- Edviro's specs, plans, explorations, decisions, surfaces and changelogs live in `Edviro-YC/edviro-specs` (`gh repo clone Edviro-YC/edviro-specs`), not in this repo. Read its `AGENTS.md` first.
- Before building a feature, find or write its spec there (`context-v/specs/`, naming every repo it touches in `repos:`) and open a PR for review.
- After any production release, run the surface check (`context-v/loops/Surface-Check.md` in edviro-specs) and write the internal changelog entry there, plus an external draft if customers will notice.
