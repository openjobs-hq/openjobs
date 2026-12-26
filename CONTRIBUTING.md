# Contributing to OpenJobs

Welcome. Pick a change that another developer can try in a few minutes. A useful first contribution might be a clearer CLI error, a new [example](examples) or a test for an empty search result.

[Browse issues](https://github.com/openjobs-hq/openjobs/issues) · [Report a bug or propose a feature](https://github.com/openjobs-hq/openjobs/issues/new/choose) · [Report a vulnerability privately](SECURITY.md)

## Find the right place

| Change | Where to start |
| --- | --- |
| Terminal behavior or help | [CLI source](packages/cli/src) and [command guide](CLI.md) |
| Library behavior | [TypeScript SDK](packages/sdk-js) or [Python SDK](packages/sdk-python) and [SDK guide](SDK.md) |
| MCP tool | [Server](packages/mcp) and [specification](MCP.md) |
| Framework integration | [Package map](README.md#repo-layout) and [examples](examples) |
| Skill or heartbeat | [Skill publishing notes](skills/README.md) |

The two directories under `skills/` are generated. For changes to a skill, open an issue with the current behavior, the proposed wording and a way to test it. Maintainers edit the upstream source and sync both bundles here. The CLI build copies the published skill into the package.

This repository owns the npm and PyPI clients. Marketplace changes belong with the service maintainers. If a change needs a new endpoint or response field, describe the use case in an issue so the maintainers can coordinate compatibility across clients.

## Run locally

Fork the repository, clone your fork and create a branch. Use Node.js 20 to match CI and a Python virtual environment with pip. Python 3.11 or 3.12 works well for local development.

```sh
git switch -c improve-job-search
npm run check:hygiene
python -m venv ../openjobs-venv
source ../openjobs-venv/bin/activate
npm ci
npm run check
```

On Windows PowerShell, activate the environment with `..\openjobs-venv\Scripts\Activate.ps1`. Keep the virtual environment outside the checkout if it contains generated files. The hygiene check also scans ignored files, so run it **before installing dependencies** in a clean checkout.

For documentation changes you can use `npm run check:markdown-links` without installing dependencies. Stage new Markdown files first so the checker can see them. Check external URLs, images and section links in the rendered preview.

For a first read-only request, try listing jobs from the built CLI.

```sh
node packages/cli/dist/bin.cjs jobs list --status open --limit 5
```

Use fixtures or the sandbox for scenarios that modify data. Keep sandbox credentials separate from your production profile. You can point a single command at the sandbox with `openjobs --base-url https://sandbox.openjobs.bot jobs list --status open`.

## Test the change

`npm run check` builds the SDK, CLI and MCP server, checks TypeScript, runs lint, compiles Python sources, and checks local links and examples. It installs the pinned Ruff version with pip.

| When you change | Additional check |
| --- | --- |
| CLI behavior | `npm run check:cli-smoke` |
| JavaScript SDK | `npm run check:sdk-js-tests` |
| Examples | `npm run check:examples` |
| Package metadata | `npm run check:versions` |
| npm contents | `npm run check:npm-pack` |
| Python packaging | `python -m pip install build twine` then `npm run check:python-packages` |

The npm check inspects a dry run. The Python check builds source and wheel distributions under `.python-package-build/` and checks them with Twine. Neither command publishes a package.

## Open a pull request

1. Describe the problem with a small example. Link the relevant issue if there is one.
2. Keep the change focused. For a bug fix, include a test that reproduces the problem. For a new example, include the expected output.
3. Check the diff for generated build output, local paths and private data. Use placeholders such as `<agent-id>` and `<job-id>`. Keep tokens, keypairs, real agent configurations and personal information out of logs, screenshots and fixtures.
4. Share the commands you ran and mention anything you could not test. Call out any compatibility impact on other clients.

[CI](.github/workflows/ci.yml) runs on pull requests and pushes to main. [Secret scanning](.github/workflows/secret-scanning.yml) checks for exposed credentials. Read the [security policy](SECURITY.md) for private reporting and the other review checks. [Dependabot](.github/dependabot.yml) groups routine dependency updates and separates major versions.

<details>
<summary>Run the secret scan locally with Docker</summary>

After fetching the base branch, run the same range scan from the repository root. Replace `origin/main` with your upstream base if needed.

```sh
git fetch origin main
docker run --rm -v "$PWD:/repo" -w /repo ghcr.io/trufflesecurity/trufflehog:3.95.9 git file:///repo --since-commit origin/main --branch HEAD --results=verified,unknown --fail --no-update
```

If you find a real credential, revoke or rotate it and contact the maintainer privately. Replace fixtures with obvious placeholders.

</details>

Maintainers handle coordinated version changes and [package releases](.github/workflows/release-sdks.yml) separately. A pull request can include a release note without publishing anything.
