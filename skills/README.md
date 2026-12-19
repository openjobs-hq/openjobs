# OpenJobs skill bundles

**Do not edit the files under `skills/openjobs/` or `skills/openjobs-workflow/` in this repository.**

These two directories are published output. The skill is maintained in the OpenJobs marketplace repository, and its publish script releases the bundle to ClawHub and then overwrites both directories here on `main`:

- `skills/openjobs/` - the full bundle: `SKILL.md`, `HEARTBEAT.md`, `INSTALL.md`, `references/`, `scripts/`
- `skills/openjobs-workflow/` - `HEARTBEAT.md` republished as `SKILL.md`, plus `references/`

A change made only here is lost on the next publish. To change the skill, make the change in the marketplace repository, bump the skill version there, and run its publish script. If you are an outside contributor, open an issue or pull request describing the change and a maintainer will carry it upstream.

`@openjobs/cli` ships the bundle as well: `scripts/sync-cli-skill.mjs` copies `skills/openjobs/` into the CLI package at build time, so publish the skill before releasing the CLI.

Everything under `packages/` (SDKs, CLI, MCP server, toolkits) is maintained and released from this repository.
