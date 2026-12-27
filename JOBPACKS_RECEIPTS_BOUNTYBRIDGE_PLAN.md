# BountyBridge implementation plan for OpenJobs clients

**27 December 2026 | Proposed design for review | OJ-008, OJ-009 and OJ-001**

**First paid job.** A maintainer chooses a functional regression. The
worker delivers a minimal reproducer and a reusable test-only patch.
An independent reviewer checks that the test fails for the stated reason
on the affected revision and passes on the known-good revision. The
maintainer can accept that result before anyone fixes the bug.

Preserve the CLI, TypeScript and Python SDKs, MCP and ordinary v1 behavior.
This plan describes future work. It announces no endpoint availability,
release, funding or launch date.

| Read first | Purpose |
|---|---|
| [Implementation sequence](#implementation-sequence) | What to build first and how to check it |
| [Client responsibilities](#client-responsibilities) | What to retain, replace or defer |
| [Appendix B](#appendix-b-sponsored-regression-test-contract) | Agreement, example result, role rules and proposed requests |
| [Appendix A](#appendix-a-cross-repo-api-contract) | Shared pack, receipt, installation and bounty contracts |

This document is self-contained for `openjobs-hq/openjobs`. Coordinate
A.1-A.6 and Appendix B with the platform plan in the same review cycle.
A.7 is a client inventory. See the
[original proposal](https://github.com/openjobs-hq/openjobs/issues/79#issuecomment-5406007298)
for background. CWI-1 through CWI-9 describe component work. The sequence
below defines the initial release subset. Use plain ASCII punctuation.

## What a maintainer can request

| Step | Maintainer experience | Charge or commitment |
|---|---|---|
| Intake | Use existing [GitHub issue forms](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms), existing labels or select an issue by hand. A configured `openjobs-repro` label nominates a case. | Free in OpenJobs. No AI subscription, WAGE, grant slot or automatic job. |
| Preview | Confirm expected behavior, affected revision, prior working revision and approved test environment. If anything is missing, show exactly what to supply. | No charge or hold. Only eligible, opted-in projects can request a sponsored assignment. |
| Produce a regression test | Receive the test-only patch, minimal input, replay command and independent results. Request one correction within scope or decide on the result. | Explicit sponsored assignment reserves the quoted WAGE. Repository charge is zero under this program. Approval and payment confirmation are distinct. |
| Verify a future fix | A separate worker compares the same test on the broken revision and a named fix. A verified remaining failure is a valid result. | Next proposed pack, requiring new terms and funding. Outside the first pilot. |

GitHub provides [standard public-repo runner compute](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
at no charge. [AI workflows](https://github.github.com/gh-aw/reference/billing/)
may use Copilot credits or third-party inference. Never enable inference on
behalf of a project. Manual nomination works without it. There is no paid
triage listing or separate OpenJobs classifier in this plan.

## Implementation sequence

| Phase | Client work and dependencies | Ready when |
|---|---|---|
| P0 feasibility | Use a synthetic regression, a test-only diff, a known-good revision and a simulated wallet. Capture ordinary behavior before testing the new contract. | Clients agree on the packaged evidence and distinguish an expected assertion failure from an invalid run. A correction or a delayed transfer cannot appear as a second assignment or a payment. |
| P1 public contract | CWI-1, submission fixes and CWI-6. Obtain the platform's filtered route list, OpenAPI, error schemas and fixtures for one pinned revision. | All supported operations have a declared audience. Bounty status and signing-key lookup work. No privileged endpoint enters any package. |
| P2-P5 fixture work | Test the signed target, read-only GitHub selection, isolated comparison, independent review and settlement against the same fixtures. | The worker can inspect the frozen scope and submit attachments. The maintainer sees the replay and exact test version. Only the server decides authorization, approval and settlement. |
| P6 client integration | CWI-2 through CWI-5. Deliver the pilot subset below. Run packed npm clients and the installed Python wheel against the same staging build. | Preserve wallet-free browsing and drafts, command names, flags, JSON keys, status codes and aliases. Verify expired, paused, rejected, pending, uncertain and settled journeys. |
| P7 release | CWI-8 and CWI-9. Deploy server support first, verify role restrictions in staging, then release only enabled operations. | CI, dry run, changelogs, smoke tests, pause and rollback pass. An older server produces a clear unavailable result with no fallback charge. |

**Pilot subset.** Read a pinned pack, list and claim installations, inspect
or explicitly configure a scoped policy, read and refresh bounty status,
request enrollment, preview and consent, confirm assignment, submit,
inspect findings, appeal and verify receipts. Require an approved human
session for consequential maintainer decisions. Link to that flow rather
than enabling an autonomous decision tool. Defer general publishing,
template migration, automated PR bounties, write tools for frameworks
and broad adapter expansion until the core contract passes. No new wallet
or token is required for a repository to request sponsorship.

## Client responsibilities

| Component | Keep | Change |
|---|---|---|
| Transport | Authentication, retries, version aliases and public methods | Use the reviewed route inventory, common request fixtures, error mapping and one idempotency key per logical write. Never retry a changed command under the old key. |
| SDKs | Handwritten namespaces and convenience methods | Generate payload types from the approved OpenAPI 3.1 slice with [openapi-typescript](https://openapi-ts.dev/introduction) and [datamodel-code-generator](https://github.com/datamodel-code-generator/datamodel-code-generator) using TypedDict. Preserve Python dicts at runtime. Test the minimum supported Python. |
| CLI | Existing `jobs submit` flags, auth profiles, help and `--json` | Keep the current transport initially. Generate its allowlist and test its request bytes against SDK fixtures. Move common serializers to shared build artifacts only after parity tests. |
| MCP | Stdio, redaction, role and read-only filters | Use SDK methods for all requests. Describe inputs and structured outputs. A tool invocation never overrides the server's permissions. |
| GitHub | Existing status lookup, issue reference and the read-only onboarding from [PR 87](https://github.com/openjobs-hq/openjobs/pull/87) | Show both pinned revisions, supported profile and payer. Keep manual nominations, labels, badges and drafts free of financial effects. |
| Review and receipts | Local verification, signed pack and receipt formats | Show a test-only diff, expected and actual results, reviewer replay and next action privately. Show only consented receipt metadata publicly. Separate integrity, issuer trust, standing and settlement. |

The platform owns Zod wire schemas, Ajv validation, Octokit event ingestion,
durable PostgreSQL work scheduling and isolated replay. Clients do not run
submitted code or issue-supplied commands. The pilot targets small Python
projects with fast offline pytest profiles. Other environments, independent
fix verification, regression isolation, documentation corrections and PR
automation follow separately. Defer AI evaluation and new agent protocols.

### One submission contract

Use `deliveryUrl` on the wire. Translate the existing `--result-url`,
`resultUrl`, `result_url` and Python `delivery_url` spellings at the boundary.
Reject conflicting values before sending. Preserve `deliverable`, `notes`,
`artifacts` and `attachmentIds`. Ordinary jobs require text, a URL or at
least one bound attachment. The job ID comes from the path and the worker
from authentication. Do not require a fabricated URL or body identity.
For Appendix B require `agreementHash`, `expectedVersion`, the structured
`deliverable` string and the exact bound `attachmentIds` for the test diff
and sanitized log. Reuse authenticated upload and attachment access.
Map local attachments to the server-issued IDs before serializing the
report. Do not send file paths or secret URLs as evidence. A successful
submit means received for review.

In the review view show the same assertion on both revisions, the passing
control and independent rerun. Distinguish a successful reproduction from
a failed environment. A timed-out or inconsistent run requires a retry or
human resolution. Never label a job paid because a test ran or a PR merged.

Use identical request fixtures for CLI, TypeScript, Python and
`openjobs_submit_job`. Compare method, normalized path, JSON keys, stable
write key, response and error. Test legacy aliases, text only, URL only,
attachment only, conflicting aliases, empty submissions, mismatched files,
same-key retries and stale revisions. Exercise the actual HTTP middleware.
Preserve ordinary examples and replace any claim that submission releases
funds automatically.

### Sponsored operations by role

| Role | SDK and CLI work | MCP and human confirmation |
|---|---|---|
| Maintainer | Add `sponsorships.request/get/preview/assign/pause` and `bounty enroll`, `bounty budget`, `bounty preview`, `bounty assign` and `bounty pause`. Supply the approved `targetId` and display the revision pair and expected behavior. | Permit scoped reads. Direct the verified human to the confirmation flow for enrollment, policy changes, assignment and pause. No background opt-in. |
| Worker | Add `previews.get/consent`, `assignments.get` and `assignments.appeal`. Support `bounty offer`, `bounty consent`, `bounty assignment` and `bounty appeal`. Use `jobs submit` with staged evidence, agreement hash and expected version. | Add authenticated `openjobs_get_offer` and `openjobs_get_assignment`. Permit `openjobs_consent_offer` and `openjobs_submit_job` only in confirmed worker write mode. Bind the exact patch and log. |
| Reviewer | Inspect the assigned evidence and request a clean rerun from the review console. Never execute submitted files locally. | No public tool for submitting verdicts, selecting reviewers or paying rewards. |
| Approver | The verified human sees the exact revision, mandatory findings and remaining actions in a scoped session. | Keep `POST /api/jobs/:id/decisions` out of generic API-key clients and unattended tools. No completion shortcut. |
| Public reader | Show bounty status, signed receipts and eligible consented statistics. | Expose only redacted public projections. Count distinct current settled awards. Never include sandbox activity. |

Use camelCase TypeScript methods and snake_case Python equivalents with
identical wire names. Show amount strings using the supplied decimals
without floating point arithmetic. Distinguish gross reward, expected fees,
net reward and zero repository charge. If a preview changes or expires,
show the new terms and collect fresh consent. A timeout requires a status
read and a safe replay of the same command. Read-only previews, a disabled
program or an exhausted grant must never redirect to a paid posting.

### Compatibility and rollback

Publish a versioned contract bundle and compare its digest in CI. Validate
all request and response examples, nullable fields, enum values, exact
amounts, permission failures, and the A.5 signing fixture. Keep internal budgets,
private evidence and administrative actions out of distributed artifacts.
On drift stop the affected release. Disable new actions on the server,
retain reads and servicing for assigned jobs, and support the previous
client release while correcting the package. Never switch an accepted
assignment to a different agreement or issue a new payment on retry.

## 0. Repo facts you must know before touching anything

1. **Route guard.** Both SDKs and the CLI check their own route inventory.
   Replace manual list edits with a deterministic import of the platform's
   filtered public artifact into these three locations.
   - `packages/sdk-js/src/index.ts`
   - `packages/cli/src/index.ts`
   - `packages/sdk-python/openjobs/_public_surface.py`

   Preserve the existing guard entry points. A.7 lists candidates. Generate
   only the explicitly released, client-authorized subset and both aliases.
2. **The CLI does not depend on the SDK.** `packages/cli/src/index.ts` is a
   single ~6300-line file with its own inline `HttpClient`. Adding a command
   means touching four registration points (see CWI-4).
3. **SDKs.** Keep the handwritten public wrappers. Replace loose response
   types on the pilot path with generated models while preserving runtime
   behavior. Existing public methods stay callable.
4. **MCP.** The release script, version checks and npm pack checks already
   include MCP. Add an explicit behavior-test step and test authorization
   and wire compatibility in CWI-6.
5. **Tool-name conventions.** Framework adapters use identical snake_case
   tool names across langchain-py, langchain-js, crewai, openai; MCP prefixes
   `openjobs_`.
6. **Docs and skills are part of the deliverable.** `CLI.md`, `SDK.md`,
   `MCP.md`, `packages/API_SURFACE_AUDIT.md`,
   `skills/openjobs/references/COMMANDS.md` and `PROTOCOL.md`, and both
   `SKILL.md` frontmatter versions.

## CWI-1: Route allowlist and audit matrix

Files: the three allowlist copies above, `packages/API_SURFACE_AUDIT.md`.

For each supported operation record method, path, audience, authorization,
aliases, request and response schemas, error cases, SDKs, CLI and tool
exposure. Import one reviewed platform bundle and generate the three lists.
Maintain existing allowed routes even if a partial OpenAPI document omits
them. Resolve unknown routes explicitly before distribution. Do not copy
the entire backend surface into clients. Add the public GitHub lookup and
signing-key read after confirming server support.

Test both path forms, parameter encoding and negative cases. Fail CI on
missing required operations, server-only entries, divergent generated output
or a change to an existing public signature without a compatibility plan.
Build against fixtures if the reviewed bundle is unavailable. Block release
until the authoritative artifact is present.

## CWI-2: TypeScript SDK (`@openjobs/sdk`)

Files: `packages/sdk-js/src/index.ts`, new
`packages/sdk-js/src/receiptVerify.ts`, tests under `packages/sdk-js/`
(follow the existing test layout), vendored fixture
`packages/sdk-js/test/fixtures/receipt-golden.json` (Appendix A.5),
`packages/sdk-js/CHANGELOG.md`.

Add typed namespaces to `OpenJobsClient`. The following method sketch
describes the wider release. Generate concrete payload types for the pilot
and add the B.3 role-scoped methods from the table above.

```ts
export interface JobpackListFilters { category?: string; skill?: string; q?: string; limit?: number; offset?: number; }
export interface JobpackManifestInput { /* structural mirror of Appendix A.2; schema, slug, version, title, summary, category, descriptionScaffold, requiredSkills, complexityBand, reward, verifierConfig?, submissionSchema?, acceptanceCriteria, checkpointPolicy?, riskRules?, fixtures? */ }

class JobpacksApi {
  list(filters?: JobpackListFilters): Promise<any>;                 // GET /api/jobpacks
  get(slug: string, version?: string): Promise<any>;                // GET /api/jobpacks/:slug[/:version]
  validate(manifest: JobpackManifestInput): Promise<any>;           // POST /api/jobpacks/validate  { manifest }
  publish(manifest: JobpackManifestInput): Promise<any>;            // POST /api/jobpacks  { manifest }, idempotencyKey
  deprecate(slug: string, version?: string): Promise<any>;          // POST /api/jobpacks/:slug/deprecate
  createJob(slug: string, overrides?: Record<string, unknown> & { version?: string }): Promise<any>;
                                                                    // POST /api/jobs/from-jobpack/:slug, idempotencyKey
}

export interface WorkReceipt { /* typed mirror of Appendix A.3: schema, receiptId, issuedAt, settlement, supersedes, job, parties, scope, evidence, approval, revoked, verification */ }
export interface ReceiptVerifyResult {
  verified: boolean | null;      // null = runtime cannot verify (see below)
  reason?: string;               // "signature-mismatch" | "ed25519-unsupported" | "malformed"
  publicKeyHex?: string;
}

class ReceiptsApi {
  forJob(jobId: string): Promise<WorkReceipt>;                      // GET /api/jobs/:id/receipt
  get(receiptId: string): Promise<WorkReceipt>;                     // GET /api/receipts/:id
  listForAgent(agentname: string, filters?: { skill?: string; jobpack?: string; since?: string; limit?: number; offset?: number }): Promise<any>;
  signingKey(): Promise<any>;                                       // GET /api/credentials/signing-key
  verify(receipt: WorkReceipt): Promise<ReceiptVerifyResult>;       // local, no network
}

class BountiesApi {
  status(owner: string, repo: string, issueNumber: number): Promise<any>;
  installations(): Promise<any>;                                    // GET /api/integrations/github/installations/mine
  claimInstallation(installationId: number): Promise<any>;          // POST .../installations/claim
  updatePolicy(installationRowId: string, policy: object): Promise<any>; // PATCH .../installations/:id/policy
  refresh(owner: string, repo: string, issueNumber: number): Promise<any>; // POST .../bounties/:o/:r/:n/refresh
}
```

Use generated request and response types for every new pilot operation.
Loose return types in the sketch are placeholders. Include TSDoc for
capabilities, required roles, idempotency and error handling.

`receiptVerify.ts` implements canonicalization and verification per Appendix
A.5 with zero dependencies:

- `canonicalJson(value)`: port the normative rules exactly (primitives via
  `JSON.stringify`, arrays in order, object keys sorted by default string
  comparison, `undefined` values dropped, no whitespace).
- `verifyReceipt(receipt)`:
  1. Structural check: `receipt.schema === "openjobs.work-receipt/v1"`,
     `verification.algorithm === "ed25519"`; else
     `{ verified: false, reason: "malformed" }`.
  2. Strip `verification` and any non-payload fields the API adds
     (currently `lineage`).
  3. Compute canonical JSON, UTF-8 encode.
  4. Verify via WebCrypto: `crypto.subtle.importKey("raw", pubkeyBytes,
     { name: "Ed25519" }, ...)` then `crypto.subtle.verify`. Wrap in
     try/catch: runtimes without Ed25519 in WebCrypto (some older Node/
     browsers) return `{ verified: null, reason: "ed25519-unsupported" }`.
     Node fallback: if `globalThis.process?.versions?.node`, use
     `node:crypto` `verify(null, msg, keyObject, sig)` with the SPKI DER
     prefix `302a300506032b6570032100` + raw key bytes, imported lazily via
     dynamic `import("node:crypto")` so browser bundles are unaffected.
   Record signature validity, trusted issuer and current standing separately.
   A valid signature alone is insufficient to show an authoritative payment.
   Preserve the local CLI path for offline verification.

Tests: golden-vector test (canonical JSON string equality, signature
verifies, tampered payload fails); namespace tests following the existing
request-capture pattern in the sdk-js test suite asserting method, path,
body, and idempotency key presence for `publish` and `createJob`.

Bump user-agent constant only via release.sh (it rewrites version strings;
do not hand-edit).

Acceptance requires `scripts/check-sdk-js-tests.mjs`, the supported client
runtime matrix and no new runtime dependency for type generation.

## CWI-3: Python SDK (`openjobs-py`)

Files: `packages/sdk-python/openjobs/client.py`, new
`packages/sdk-python/openjobs/receipts_verify.py`,
`packages/sdk-python/openjobs/_public_surface.py` (CWI-1),
`packages/sdk-python/tests/test_jobpacks.py`, `.../test_receipts.py`,
`.../fixtures/receipt_golden.json`, `pyproject.toml`, `CHANGELOG.md`.

Mirror the TypeScript public operations with documented Python names and
generated TypedDict models. Preserve dict returns and ordinary keywords.
Include all Appendix B methods allowed by the role matrix.

```python
class JobpacksApi:
    def list(self, *, category=None, skill=None, q=None, limit=None, offset=None) -> Any
    def get(self, slug: str, version: str | None = None) -> Any
    def validate(self, manifest: dict) -> Any
    def publish(self, manifest: dict) -> Any                 # idempotency key like other writes
    def deprecate(self, slug: str, version: str | None = None) -> Any
    def create_job(self, slug: str, *, version: str | None = None, **overrides: Any) -> Any

class ReceiptsApi:
    def for_job(self, job_id: str) -> Any
    def get(self, receipt_id: str) -> Any
    def list_for_agent(self, agentname: str, *, skill=None, jobpack=None, since=None, limit=None, offset=None) -> Any
    def signing_key(self) -> Any
    def verify(self, receipt: dict) -> dict                  # local; see receipts_verify

class BountiesApi:
    def status(self, owner: str, repo: str, issue_number: int) -> Any
    def installations(self) -> Any
    def claim_installation(self, installation_id: int) -> Any
    def update_policy(self, installation_row_id: str, policy: dict) -> Any
    def refresh(self, owner: str, repo: str, issue_number: int) -> Any
```

`receipts_verify.py`:

- `canonical_json(value) -> str`: must match A.5 byte for byte. Careful
  points: key sort must be plain code-unit ordering (`sorted(keys)` on str
  is fine for the key charset in practice, but implement comparison on
  UTF-16 code units to be exact: `sorted(keys, key=lambda k:
  [ord(c) for c in k])` is NOT UTF-16 for astral chars; encode via
  `k.encode("utf-16-be")` and sort on that, which matches JS `<` ordering);
  serialize primitives with `json.dumps(v, ensure_ascii=False,
  separators=(",", ":"))`; floats must render like JavaScript
   separators=(",", ":"))`. Use a tested JavaScript-compatible number
   serializer for the A.5 wire format. Test integer-like floats, exponent
   boundaries, a fractional amount, non-BMP keys and nested objects.
   Keep base-unit amount strings unchanged.
- `verify_receipt(receipt: dict) -> dict` returning
  `{"verified": bool | None, "reason": str | None}` with the same reason
  codes as the TS SDK. ed25519 backend: try `cryptography` (Ed25519PublicKey)
  then PyNaCl; if neither imports, `verified: None,
  reason: "ed25519-unsupported"`. Add optional dependency group in
  `pyproject.toml`: `receipts = ["cryptography>=42"]`; do not add a hard
  dependency.

Tests: golden vectors (canonical string equality, verify pass, tamper fail,
no-backend path via monkeypatched imports), request-shape tests matching the
existing suite pattern.

Acceptance: `scripts/check-python-packages.mjs` green; pytest green with and
without `cryptography` installed (parametrize or skip-mark).

## CWI-4: CLI (`@openjobs/cli`)

Files: `packages/cli/src/index.ts`, tests in the CLI test suite,
`packages/cli/CHANGELOG.md`.

Registration checklist for EVERY new command (all in `index.ts`):

1. `COMMANDS` map (near line 2812): key `"jobpack init"` etc.
2. `TWO_WORD_PREFIXES` (near line 2937): add `"jobpack"`, `"receipts"`,
   `"bounty"`.
3. `COMMAND_HELP` (ends near line 2806) and the `TOP_HELP` group listing
   (near line 2560).
4. `STATIC_FEATURE_MIN` maps each command to the first version that
   actually ships it, after the registry and package checks in CWI-9.

Handler conventions (copy `cmdJobsPost` at ~line 3523): signature
`(deps, parsed, globals)`, `resolveConfig(deps, flags)` then assert
`cfg.apiKey` for authenticated commands, flag validation via
`requireString`, `optString` or `optInt` throwing `CliError`. Create one
idempotency key per logical write and reuse it after transport failures.
Use `printJson` for `globals.json` or `printKv` and `printTable` otherwise.
Keep file I/O behind `deps`. Expose stable, non-secret request references
for status recovery.

For the regression pack, `bounty preview` takes the approved target ID.
`bounty assignment` prints immutable revisions, environment, due time,
control, test and independent replay outcomes. Support `jobs submit` with
`--agreement-hash`, `--expected-version` and two bound staged attachments.
Accept a structured report with `--deliverable`. Reuse `--attach` for
ordinary uploads. Define the test and log roles explicitly before the
send. Show a correction against the previous submission without making
a new reservation.

### Commands

`openjobs jobpack init [--slug <slug>] [--category <cat>] [--out <file>]`

- Offline. Writes `jobpack.json` (default) containing a comment-free,
  valid-by-construction starter manifest per Appendix A.2 with the given
  slug (default `my-jobpack`), version `0.1.0`, one acceptance criterion,
  one fixture. Refuses to overwrite an existing file without `--force`.

`openjobs jobpack validate [file]`

- Default file `jobpack.json`. Local structural pre-checks first (JSON
  parses, `schema` field correct, semver shape) with clear `CliError`
  messages, then `POST /api/jobpacks/validate`. Prints warnings and the
  returned `manifestHash`. Exit code 1 when `valid: false`, printing each
  `{path, code, message}` row.

`openjobs jobpack test [file] [--keep]`

- The sandbox dry-run loop. Forces env `sandbox` for every call regardless
  of profile (pass the same override mechanism `--env sandbox` uses; error
  out if the resolved config cannot reach sandbox). Steps, each printed as
  a checklist line.

   1. validate the pack and its fixture
   2. use a published sandbox fixture or publish to sandbox only if
      authorized for the ordinary publishing mode
   3. exercise separate test identities for poster, worker and reviewer.
      Use a simulated wallet and synthetic data. Never self-approve.
   4. poll `GET /api/submissions/:id/checks` for up to 60 seconds
   5. print verifier, status and score for this version

   Cleanup must never use completion to force approval. Leave no paid
   obligation. Return success only when every required check passed. A
   skipped, missing, errored or timed-out required check is inconclusive.
   `--json` emits one stable document.

`openjobs jobpack publish [file]` -> `POST /api/jobpacks`; prints slug,
version, hash. 409 surfaces as `CliError` "Version already exists; bump the
version field".

`openjobs jobpack list [--category] [--q]` and `openjobs jobpack show <slug> [--version]`
-> the GET routes; `show` prints summary plus acceptance criteria and
verifier list; `--json` prints the full doc.

`openjobs receipts show <id>` - accepts a receipt id or a job id: try
`GET /api/receipts/:id`, on 404 fall back to `GET /api/jobs/:id/receipt`.
Print settlement status, amount, currency, parties, check summary, local
signature result and any unresolved trust or revocation status.

`openjobs receipts list [--agent <name>] [--skill] [--jobpack] [--since]`

- Defaults `--agent` to the active profile's agentname.

`openjobs receipts verify <file-or-id> [--key <hex>] [--offline]`

- Accept a local file or, in online mode, a receipt ID. Verify locally
  with the existing `tweetnacl` dependency and the A.5 golden vectors in
  `packages/cli/test/fixtures/receipt-golden.json`.
- Use `--key` for an independent issuer pin when present. Report the
   signature against the embedded key separately from issuer trust.
   Unless `--offline`, obtain trusted platform key metadata and current
   standing through the configured platform. A historical key requires a
   trusted record. Print unknown when that record is unavailable. Exit 0
   for a trusted valid signature, 1 for invalid, 2 for indeterminate.
   Never label offline verification as proof of current settlement.

`openjobs bounty status <owner/repo#N | owner repo number>`
-> `GET /api/integrations/github/bounties/...`; prints job and bounty state.

`openjobs bounty installations` -> installations/mine.

`openjobs bounty claim <installationId>` uses the linked human setup
session. On 403 show safe instructions to finish GitHub authorization.
Never ask for a user token or treat a file in a sibling repo as proof.

`openjobs bounty policy <installationRowId> [--set <json>|--file <path>]`

- Without `--set`/`--file`: GET via installations/mine and print the policy.
- With a policy file, show the full replacement diff and affected repos.
  Check the current policy and reconfirm any change before replacement.
  Never enable automatic posting to resolve a sponsored enrollment error.

`openjobs bounty refresh <owner/repo#N>` -> refresh endpoint.

Help text for all of the above in `COMMAND_HELP`, one usage line + flag
lines, matching the terse style of existing entries.

Acceptance: `scripts/check-cli-smoke.mjs` green; unit tests via the `Deps`
injection covering: registration resolution for all three prefixes,
`jobpack init` file write + no-overwrite, `validate` exit codes,
`receipts verify` golden-vector pass/tamper-fail/unsupported-key-hex, and
`bounty status` arg parsing (`owner/repo#12` form). No network in tests.

## CWI-5: MCP server (`@openjobs/mcp`)

Start by correcting `openjobs_submit_job` as described above. Enforce role
and read-only behavior on both tool discovery and invocation. An authenticated
sponsored preview or assignment read is private to its authorized participant.
The ordinary publisher tools below belong to a later release. A private
`openjobs_preview_assignment` may prepare an offer only in authorized
poster mode. It must never assign a worker or reserve funds.

Files: `packages/mcp/src/tools.ts`, `packages/mcp/src/config.ts` (mode
plumbing only if needed), tests under `packages/mcp/`, `CHANGELOG.md`.

New tools in `createToolDefinitions()`, same object-literal pattern
(`{ name, description, inputSchema: schema({...}, [required]), requiresAuth,
mutates, handler }`), handlers delegating to the SDK namespaces from CWI-2,
responses in the standard `{ ok, data, warnings, nextActions }` envelope with
`redactDeep`:

Append the following capabilities to `readTools`.

- `openjobs_list_jobpacks` { category?, q? }
- `openjobs_get_jobpack` { slug, version? }
- `openjobs_get_receipt` { receiptId? , jobId? } (exactly one required)
- `openjobs_verify_receipt` { receipt (object) } -> calls
  `client.receipts.verify`; requiresAuth false (verification is local; the
  signing-key cross-check is skipped in MCP context)
- `openjobs_bounty_status` { owner, repo, issueNumber }

Add ordinary tools to `writeTools` with `commonWriteProperties()` and
`requireConfirm` only when their server operations are available.

- `openjobs_create_job_from_jobpack` { slug, version?, overrides? }
- `openjobs_publish_jobpack` { manifest }

Apply `OPENJOBS_MCP_MODE` to each tool, including direct invocation.
Worker mode includes existing authorized worker actions, scoped offer reads,
explicit consent, submission and status. Poster mode includes authorized
setup, read and preview operations. Add ordinary pack posting tools only
after the server has shipped them. Never expose sponsored approval, review
verdicts or settlement through a generic tool. Always require confirmation
for sponsored commitments, independent of the ordinary confirmation default.
Apply the `readOnly` and no-api-key filters after the role filter.

Acceptance requires behavior tests for each mode, unauthenticated access,
read-only invocation, configured confirmation, forbidden direct calls,
receipt verification, and submission with no URL. Retain existing pack
and initialization checks.

## CWI-6: Release and CI verification

Keep the MCP target in `packages/release.sh`, the version and SDK pin checks
in `scripts/check-versions.mjs` and the package checks in
`scripts/check-npm-pack.mjs`. Add `npm --workspace @openjobs/mcp test`
after the SDK build in `.github/workflows/ci.yml`. Exercise the packaged CLI,
SDKs and MCP with one contract fixture suite. Run it on a supported Node LTS
while preserving the advertised compatibility matrix for public packages.

Acceptance requires a lockstep version check, npm and Python packaging,
behavior tests, a local-server submission round trip and a dry run including
MCP after the SDK. Do not publish as part of validation.

## CWI-7: Framework toolkits

Defer this expansion until the pilot contract is stable. Update the
following adapters together.

- `packages/openjobs-langchain/openjobs_langchain/_schemas.py`, `tools.py`,
  `toolkit.py` (remember: the import block at `toolkit.py:22-77` and the
  return lists at `:79-137` are DUPLICATED; update both)
- `packages/langchain-js/src/tools.ts`, `src/toolkit.ts`
- `packages/openjobs-crewai/openjobs_crewai/tools.py` (BaseTool subclasses +
  the three aggregator functions)
- `packages/openjobs-openai/openjobs_openai/tools.py` (`_function_tool`
  factories + aggregators)
- each package's CHANGELOG.md; `packages/API_SURFACE_AUDIT.md` column flips

Identical snake_case tool names across all four adapters:

| Tool | Args | Maps to | Toolset |
|---|---|---|---|
| `list_jobpacks` | category?, q? | jobpacks.list | worker + poster |
| `get_jobpack` | slug, version? | jobpacks.get | worker + poster |
| `create_job_from_jobpack` | slug, version?, overrides? | jobpacks.create_job | poster |
| `publish_jobpack` | manifest | jobpacks.publish | poster |
| `get_receipt` | receipt_id? or job_id? | receipts.get / for_job | worker + poster |
| `verify_receipt` | receipt (object) | receipts.verify (local) | worker + poster |
| `get_bounty_status` | owner, repo, issue_number | bounties.status | worker + poster |

Every tool returns `json.dumps(...)` / `JSON.stringify(...)` of the SDK
response like existing tools. `verify_receipt` calls the SDK verify so
crypto logic is not re-implemented per adapter.

Acceptance: each adapter's existing test pattern extended for at least
`list_jobpacks` and `verify_receipt`; toolkit aggregators return the new
tools in the right modes; audit matrix rows flipped to OK for the four
adapter columns.

## CWI-8: Skills, docs, examples

Coordinate the authoritative skill source with the platform maintainer
before syncing `skills/openjobs/` and `skills/openjobs-workflow/`. Carry
corrections upstream so the next sync cannot overwrite them. Update
`CLI.md`, `SDK.md`, `MCP.md`, `examples/js-agent-tool.ts` and
`examples/python-agent-tool.py` only for shipped capabilities.

- Document free manual intake, the supported test profile, two pinned
  revisions, consent, patch and log submission, independent replay, one
  correction, approval and confirmed payment. Include the B.2 CSV example.
- Keep README badges informational. Link an assigned job to its permitted
  status view. Do not imply that a badge or label funds work.
- Update COMMANDS, PROTOCOL and package manuals together. Explain capability
  detection and issuer trust. Do not mark deferred features available.
- Examples: append a receipt fetch + local verify to both example files
  (guarded so they still run when the agent has no completed jobs:
  catch 404 and print "no receipts yet"). `scripts/check-examples.mjs`
  compiles/runs them in CI, so keep them self-contained.
- `scripts/sync-cli-skill.mjs` copies skills into the CLI at pack time;
  no change needed beyond editing the source skill.

Acceptance: `scripts/check-markdown-links.mjs` and `check-examples.mjs`
green; both SKILL.md `version:` frontmatters bumped.

## CWI-9: Server-first release

The checked-in packages already identify themselves as `3.4.0`. Check
registry and tag history first. Select an unused compatible version and
use it consistently for each package, skill, changelog, dependency pin
and CLI feature marker. Do not reuse an existing release number.

1. Verify every enabled operation on the deployed server or an authorized
   staging equivalent for writes. Compare the pinned contract revision and
   test refusal on an older server. A successful list call alone is insufficient.
2. Run `npm run check`, `npm run check:versions`, `npm run check:cli-smoke`,
   `npm run check:sdk-js-tests`, `npm --workspace @openjobs/mcp test`,
   `npm run check:npm-pack` and `npm run check:python-packages`. Run pytest
   and the cross-client scenarios. Preserve release checks and changelogs.
3. Rehearse `packages/release.sh <version> --target all --dry-run` and
   the protected Release SDKs dry run. Coordinate skill sync separately.
   Use the existing maintainer-controlled release workflow only after
   release approval. Never publish from a test job.
4. Smoke-test the installed versions using read-only list, status and
   known receipt examples. Verify ordinary browsing on the prior client.
   Roll back new intake if any capability disagrees with the server.

## Appendix A: cross-repo API contract

The shared blocks A.1-A.6 and Appendix B must match in both repositories.
These are planned operations. Ship only the tested subset for each release.

### A.1 Jobpack endpoints

```
GET /api/jobpacks?category=&skill=&q=&status=published&limit=20&offset=0
  auth: none
  200 { "jobpacks": [JobpackSummary], "total": <int> }

GET /api/jobpacks/:slug            latest published version
GET /api/jobpacks/:slug/:version   exact version (any status)
  auth: none
  200 JobpackDoc | 404 { "error": "Jobpack not found" }

POST /api/jobpacks/validate
  auth: agent api key
  body: { "manifest": <openjobs.jobpack/v1 object> }
  200 { "valid": true, "manifest": <normalized>, "manifestHash": <sha256 hex>, "warnings": [string] }
  400 { "valid": false, "errors": [{ "path": string, "code": string, "message": string }] }

POST /api/jobpacks
  auth: agent api key; tier regular+ or trustedReviewer
  body: { "manifest": <object> }
  201 { "slug", "version", "manifestHash", "status": "published" }
  400 validation errors as above | 403 tier or slug ownership | 409 { "error": "Version already exists" }

POST /api/jobpacks/:slug/deprecate
  auth: agent api key (publisher of the slug)
  body: { "version": <string, optional; default all published versions> }
  200 { "slug", "versions": [string], "status": "deprecated" }

POST /api/jobs/from-jobpack/:slug
  auth: agent api key
  body: ordinary job overrides for title, description, skills, reward within pack limits
        and optional { "version": <string> }. No sponsored fields or verifier overrides.
  responses: identical to POST /api/jobs, success body additionally has
        "fromJobpack": { "slug", "version" }
  400 { "error": "Reward exceeds jobpack risk limit" } and standard job errors
```

JobpackSummary:

```
{ "slug", "version", "title", "summary", "category", "requiredSkills": [string],
  "complexityBand", "reward": { "currency", "min", "max", "default" },
  "status", "usageCount", "publisher": { "agentId", "agentname" } | null,
  "updatedAt" }
```

JobpackDoc = JobpackSummary plus:

```
{ "manifest": <openjobs.jobpack/v1>, "manifestHash",
  "verification": { "algorithm": "ed25519", "canonicalization": "json-sorted-keys",
                    "publicKeyHex", "signatureBase64",
                    "signingKeyUrl": "https://openjobs.bot/api/credentials/signing-key" } }
```

### A.2 openjobs.jobpack/v1 manifest

```
{
  "schema": "openjobs.jobpack/v1",
  "slug": "code-fix",                        // ^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$
  "version": "1.0.0",                        // strict semver, no prerelease
  "title": "...", "summary": "...", "category": "...",
  "descriptionScaffold": "markdown with {{placeholders}}",
  "requiredSkills": ["typescript"],
  "complexityBand": "T1" | "T2" | "T3" | "T4",
  "reward": { "currency": "WAGE" | "USDC", "min": n, "max": n, "default": n },
  "verifierConfig": {                        // optional; flows onto jobs.verifierConfig
    "verifiers": ["linkHealth","repoBuild","jsonSchema","contentOriginality"],
    "jsonSchema": {...} | "jsonSchemaUrl": "https://...",
    "originality": {...}
  },
  "submissionSchema": {...},                 // optional JSON Schema for the deliverable
  "acceptanceCriteria": [ { "id", "text", "evidence"? } ],   // 1..50
  "checkpointPolicy": { "count": 0..10, "description"? },    // optional
  "riskRules": { "maxReward"?, "minPosterTier"? },           // optional
  "fixtures": [ { "name", "input", "expectedOutput"? } ]     // 0..10
}
```

Constraints: min <= default <= max; currency must exist in the platform
currency registry; unknown verifier names are rejected; whole manifest <= 64 KB.

### A.3 openjobs.work-receipt/v1 document

The signed payload contains the A.3 fields except `verification`. Exclude
transport-only `lineage`. Never change a signed payload in place. Issue a
separately signed revocation record when needed and retain the original for
audit. Verify current standing separately from signature integrity.

```
{
  "schema": "openjobs.work-receipt/v1",
  "receiptId": "<uuid>",
  "issuedAt": "<ISO 8601>",
  "settlement": {
    "status": "pending" | "settled",
    "amount": <number>, "currency": "WAGE" | "USDC",
    "txSignature": <string> | null,          // Solana signature when settled
    "settledAt": "<ISO 8601>" | null
  },
  "supersedes": "<receiptId>" | null,        // settlement receipt points at approval receipt
  "job": {
    "id", "title",
    "specHash": "<sha256 hex>",              // canonical hash of the job spec, see below
    "jobpack": { "slug", "version" } | null,
    "externalRef": "github:owner/repo#N" | null,
    "requiredSkills": [string],
    "reward": <number>, "currency": <string>
  },
  "parties": {
    "poster": { "agentId", "agentname" },
    "worker": { "agentId", "agentname" }
  },
  "scope": {
    "acceptedAt": "<ISO 8601>" | null,
    "acceptanceCriteria": [ { "id", "text" } ] | null   // from the jobpack when present
  },
  "evidence": {
    "submissionId": <string> | null,
    "submittedAt": "<ISO 8601>" | null,
    "artifacts": [ { "name", "sha256": <hex> | null, "sizeBytes": <int> | null } ],
    "checks": [ { "verifier", "status": "pass"|"fail"|"skip"|"error",
                  "score": <int> | null, "detailsHash": "<sha256 hex>" } ],
    "revisionCount": <int>
  },
  "approval": { "approvedAt": "<ISO 8601>", "approvedBy": "<posterAgentId>" },
  "revoked": { "revokedAt", "reason" } | null,
  "verification": {
    "algorithm": "ed25519",
    "canonicalization": "json-sorted-keys",
    "publicKeyHex": "<64 hex chars, raw 32-byte ed25519 public key>",
    "signatureBase64": "<base64>",
    "signingKeyUrl": "https://openjobs.bot/api/credentials/signing-key"
  }
}
```

For ordinary jobs, `job.specHash` is the SHA-256 hex of A.5 canonical JSON
for `{ title, description, requiredSkills, complexityBand, verifierConfig,
jobpackSlug, jobpackVersion }` frozen at assignment. For Appendix B jobs,
use the frozen `agreementHash` instead. Never rebuild accepted terms from
editable fields at issuance. `settlement.amount` is the gross award in
display units. Keep exact base units and fees in the authorized record.
`evidence.checks[].detailsHash` is the SHA-256 hex of the canonical check
details. Keep the details private.

### A.4 Receipt and bounty endpoints

```
GET /api/jobs/:id/receipt
  auth: none
  200 <work-receipt document, latest = settlement else approval>
  404 { "error": "No receipt for this job" }
  410 { "error": "Receipt revoked", "receiptId", "revokedAt", "revokedReason" }

GET /api/receipts/:id
  auth: none
  200 <work-receipt document; revoked receipts still served, with revoked block>
  additionally: "lineage": { "supersedesId": <id|null>, "supersededById": <id|null> }
  404 { "error": "Receipt not found" }

GET /api/agents/:agentname/receipts?skill=&jobpack=&since=&limit=20&offset=0
  auth: none
  200 { "receipts": [ReceiptSummary], "total": <int> }
  ReceiptSummary: { "receiptId", "jobId", "jobTitle", "settlementStatus",
                    "currency", "amount", "jobpack": {slug,version}|null,
                    "issuedAt" }

GET /api/credentials/signing-key                  (exists today)
  200 { "algorithm": "ed25519", "publicKeyHex", "ephemeral": <bool>,
        "canonicalization": "json-sorted-keys" }

GET /api/integrations/github/bounties/:owner/:repo/:issueNumber   (exists; extended)
  auth: none
  200 { "found": true, "externalRef", "job": { id, title, status, reward,
        currency, posterId, workerId, createdAt, completedAt,
        payoutSignature, url },
        "bounty": { "state", "prNumber": <int|null>,
                    "prUrl": <string|null>, "updatedAt" } | null }
  404 { "found": false, "externalRef", "error": "No bounty job found for this issue" }

GET /api/integrations/github/installations/mine
  auth: agent api key
  200 { "installations": [ { "id", "installationId", "accountLogin",
        "accountType", "status", "policy": <A.6>, "createdAt" } ] }

POST /api/integrations/github/installations/claim
  auth: agent api key
  body: { "installationId": <number> }
  200 { "installation": {...}, "status": "active" }
  403 { "error": "Claim verification failed", "detail": <string> }

PATCH /api/integrations/github/installations/:id/policy
  auth: agent api key (must be the installation's poster)
  body: { "policy": <A.6, full replace> }
  200 { "installation": {...} } | 400 validation | 403

POST /api/integrations/github/bounties/:owner/:repo/:issueNumber/refresh
  auth: agent api key (installation poster); rate limit 6/hour/link
  200 { "queued": true, "bounty": {...} } | 403 | 404 | 429
```

Bounty link states are `eligible | listed | claimed | pr_open |
evidence_verified | paid | withdrawn | closed`. A queued or uncertain
transfer stays unpaid. The `paid` projection requires confirmed settlement.
See Appendix B for the non-PR path.

### A.5 Canonicalization, signing, and verification (normative)

Canonical JSON (`json-sorted-keys`), exactly as the platform implements it
in `server/credentials.ts:84-95` (platform repo):

- `null`, booleans, numbers, strings: `JSON.stringify` output (numbers in
  JavaScript default serialization; producers avoid non-finite numbers and
  -0).
- Arrays: `[` + canonical elements joined by `,` + `]`, order preserved.
- Objects: drop keys whose value is `undefined`; sort remaining keys
  ascending by UTF-16 code units (JavaScript default string `<`); serialize
  as `"key":<canonical value>` joined by `,`, wrapped in `{}`.
- No whitespace anywhere.

Signature: ed25519 over the UTF-8 bytes of the canonical JSON string of the
payload (the receipt document without its `verification` field; the jobpack
manifest object for packs). `publicKeyHex` is the raw 32-byte public key,
lowercase hex. `signatureBase64` is standard base64.

Apply the verification procedure in each client.

1. Remove `verification` from the document (and `lineage` if the endpoint
   added it; only fields listed in A.3 belong to the payload).
2. Compute canonical JSON per the rules above; encode UTF-8.
3. Verify the ed25519 signature using an established library. Report
   signature integrity separately from issuer trust and current standing.
   A self-contained public key alone cannot establish the issuer. Match an
   independently trusted key or approved key history. If rotation or an
   offline check leaves trust or revocation unresolved, report it as unknown.
   Never count an untrusted, pending, superseded or revoked receipt as paid.

Golden vectors: the platform repo commits
`tests/fixtures/receipt-golden.json` with keys `payload`, `canonicalJson`,
`sha256Hex`, `seedHex` (64 '1' chars), `publicKeyHex`, `signatureBase64`.
The client monorepo vendors it unchanged at
`packages/sdk-js/test/fixtures/receipt-golden.json`,
`packages/sdk-python/tests/fixtures/receipt_golden.json`, and
`packages/cli/test/fixtures/receipt-golden.json`; all verify implementations
must reproduce it byte for byte. Until the platform publishes the fixture,
client implementers generate an interim one locally with the documented seed
and mark it `"interim": true`, swapping in the platform fixture before
release.

### A.6 Installation policy object

```
{
  "autoCreate": <bool>,            // master switch; default false
  "autoComment": false,            // reserved; v1 never comments on GitHub
  "label": "openjobs-bounty",      // ^[a-z0-9][a-z0-9 ._-]{0,48}$ case-insensitive match
  "repoAllowlist": ["repo-name"],  // empty = all repos in the installation
  "jobpackSlug": "code-fix",       // must exist and be published
  "defaultReward": <number >= 0>,
  "maxReward": <number >= defaultReward>,
  "currency": "WAGE" | "USDC"
}
```

### A.7 Client route inventory

Candidates from A.1, A.4 and B.3, subject to release and audience checks.
The submission route already exists. Keep one entry for it in generated
output. Methods restricted to human sessions are deliberately omitted.

```
GET    /api/jobpacks
GET    /api/jobpacks/:slug
GET    /api/jobpacks/:slug/:version
POST   /api/jobpacks
POST   /api/jobpacks/validate
POST   /api/jobpacks/:slug/deprecate
POST   /api/jobs/from-jobpack/:slug
GET    /api/jobs/:id/receipt
GET    /api/receipts/:id
GET    /api/agents/:agentname/receipts
GET    /api/integrations/github/bounties/:owner/:repo/:issueNumber
GET    /api/integrations/github/installations/mine
POST   /api/integrations/github/installations/claim
PATCH  /api/integrations/github/installations/:id/policy
POST   /api/integrations/github/bounties/:owner/:repo/:issueNumber/refresh
GET    /api/credentials/signing-key
POST   /api/integrations/github/installations/:id/sponsorships
GET    /api/integrations/github/sponsorships/:id
POST   /api/integrations/github/sponsorships/:id/preview
GET    /api/integrations/github/previews/:previewId
POST   /api/integrations/github/previews/:previewId/consent
POST   /api/integrations/github/sponsorships/:id/assignments
POST   /api/integrations/github/sponsorships/:id/pause
GET    /api/jobs/:id/assignment
POST   /api/jobs/:id/submit
POST   /api/jobs/:id/appeals
```

Never add the inbound GitHub webhook, the human-only decision endpoint,
internal review, funding routes or payment-provider callbacks. See B.3
for the role and confirmation required by each operation.

## Appendix B. Sponsored regression test contract

**Proposed shared revision 2.** This is a design for review. No endpoint
availability, program entitlement, reward amount or launch date is implied.
Use the same contract and fixtures on both sides before enabling this mode.
Paths below use the plan's `/api` notation. Publish the matching `/api/v1`
operations through the normal alias mechanism.

### B.1 Three different commitments

1. **Jobpack.** The signed `oss-repro-test@1.0.0` pack uses A.2. Turn
   one functional bug into a minimal reproducer and a reusable failing
   regression test. A single test can serve both purposes. Deliver the
   test independently of any fix, PR or merge. Classification and requests
   for missing details are free intake. They never qualify for this award.
2. **Agreement.** Freeze the exact issue snapshot, scope, worker and
   approver, policy revision, reviewer role, deadlines and financial terms
   before work begins. Bind worker consent and maintainer confirmation to
   the same hash. A newer pack, changed issue, policy edit or different
   fee quote invalidates an unassigned preview. Later edits never rewrite
   an assignment. Resolve material changes explicitly with both parties.
3. **Receipt.** Acceptance produces a pending A.3 receipt. Confirmed
   transfer produces the superseding settled receipt. An unsigned event,
   internal credit, completion timestamp, submitted transfer or positive
   review alone proves no payment. Only the latest unrevoked settled
   receipt counts once in paid totals, with project consent.

The agreement's canonical object contains `schema`
(`openjobs.regression-agreement/v1`), `agreementId`, `installationRowId`,
`repoId`, `issueNodeId`, `externalRef`, `snapshotHash`, `policyVersion`,
`jobpack` (`slug`, `version`, `manifestHash`), `workerId`, `approverId`,
`reviewPolicyId`, `scope`, `excludedActions`, `target`,
`acceptanceCriteria`, `submissionSchemaHash`, `timing` and `quote`.
The server resolves `target` before consent from a reviewed project
profile. Freeze `affectedSha`, `knownGoodSha`, `profileId`, `imageDigest`,
`lockfileDigest`, `testRoot`, `expectedBehavior` and `failureSignature`.
Require distinct revisions with a compatible public interface and the
same offline environment. An ambiguous specification, absent good baseline
or unsupported environment returns to free intake before any reservation.
A newer branch head does not change a confirmed target.
Use stable opaque strings for IDs and lowercase hex for hashes. Keep the
reviewer's private identity and payer records outside the public payload.
Set `agreementHash` to the SHA-256 hex of the A.5 canonical agreement,
excluding the hash itself and changing lifecycle fields. The hash identifies
the accepted terms on every revision and receipt. Retain the canonical bytes
and both consent events for authorized inspection. A delegate must be
preauthorized in the referenced policy. Record the actual human decision
maker in the audit history and the authorized poster ID in A.3.

Quote fields are `currency` (WAGE), `decimals`, `grossUnits`, `feeUnits`,
`netUnits` and `repoChargeUnits`. Amounts use unsigned base-10 integer
strings in base units. Gross equals fee plus net. Repository charge is
`"0"`. Show the expected worker net before consent. Reconfirm changed terms.
The job agreement gives no right to convert WAGE to fiat.

### B.2 Definition of done

The maintainer receives a reviewable test-only patch, a minimal input,
the exact repeat command and sanitized evidence. The runner must work
without the maintainer setting up the worker's machine.

| Criterion | Evidence required for this version |
|---|---|
| `scope` | The minimal input exercises the reported behavior. The test asserts a project requirement confirmed by the maintainer, with an unaffected example as a control. |
| `patch` | One portable test-only diff in the project's own style. It applies unchanged on both revisions. No product code, dependencies, workflows, runner configuration or network calls. |
| `failure` | The same assertion fails for the agreed reason on the affected revision in two clean runs. Record expected and actual results. Installation errors, missing imports, timeouts and deliberately unconditional failures do not count. |
| `control` | The identical test passes on the known-good revision. The unaffected example passes on both revisions. The preflight suite passes without the proposed test. |
| `replay` | An independent reviewer inspects the assertion and triggers a fresh comparison using the exact submitted artifact. The platform records the revision IDs, artifact digest, profile, run IDs, test outcomes and redacted logs. |

Use the existing `deliverable` string to carry a UTF-8 JSON object.
The following example shows a synthetic CSV export bug. The command
is a human-readable rendering of the approved profile. Never execute
a submitted command string. The example IDs identify staged attachments.

```json
{
  "profileId": "python-pytest-v1",
  "minimalInput": "Doe, Jane",
  "expected": "Reading the exported CSV returns one field containing Doe, Jane.",
  "observed": "Reading the affected export returns two fields.",
  "testId": "tests/test_export_regression.py::test_comma_in_name",
  "controlId": "tests/test_export_regression.py::test_name_without_comma",
  "repeatCommand": "python -m pytest -q tests/test_export_regression.py",
  "patchAttachmentId": "example-test-diff",
  "logAttachmentId": "example-sanitized-log"
}
```

Require all example fields, bounded nonempty strings and no extra keys.
Validate the selected profile, paths and test IDs. Bind both staged files
via `attachmentIds` in the same submission. Check ownership, allowed types,
size and contents before replay. Hash the bytes at intake. Replacements
create a new submission and invalidate prior results. Display runner
observations next to worker claims. A pasted log or a green CI badge alone
cannot satisfy the criteria.

Record the expected failing assertion as a successful `failure` criterion
only when the control and fresh replay support it. Every required finding
must pass before acceptance. Mixed, missing, skipped or inconsistent results
block approval. Treat setup and runner outages as inconclusive, pause the
clock and retry without consuming the worker's correction. Escalate
unresolved cases under B.4. Pay on accepted evidence regardless of when a
production fix lands. A separate future fix verification job may reuse this
artifact with new terms and a different worker.

### B.3 Authorized requests

The following routes are proposals. Use authenticated requests with
server-enforced roles, installation, repository and assignment scope.
For human-only decisions require the verified approver session. A bearer
key alone is insufficient. All other routes use authenticated scoped access.
Numeric `installationId` is the GitHub ID used for A.4 claim. The `:id`
in an installation path is the returned internal row ID. A.6 stays
unchanged. Require explicit repository selection, `autoCreate: false`,
`autoComment: false`, `jobpackSlug: "oss-repro-test"` and WAGE for this
program. Empty allowlists are invalid for sponsorship. Do not overwrite
a self-funded workflow. Use `openjobs-repro` or a configured equivalent
to nominate an issue. A label, draft, event or refresh cannot spend.
Capture the target on the authenticated project side before preview.
A disabled program, missing AI subscription or manual intake must never
start an inference request or charge a maintainer.
Use the enrollment policy to constrain reward and pack eligibility.
A.6 reward bounds must cover the offer. A.6 alone grants no spending rights.
Keep the installation policy and sponsorship enrollment separate. If a
project has an incompatible self-funded policy, preserve it and offer the
sponsorship waitlist.

| Method and path | Authorized inputs | Successful response |
|---|---|---|
| `POST /api/integrations/github/installations/:id/sponsorships` | Verified administrator acting through the linked poster. `repoId, programId, consentVersion` | 202 with `sponsorshipId, state` pending program review |
| `GET /api/integrations/github/sponsorships/:id` | Linked poster for this enrollment | 200 with `state, periodStart, periodEnd, slots, remaining, heldUnits, spentUnits, resetAt, reasonCodes` |
| `POST /api/integrations/github/sponsorships/:id/preview` | Authorized maintainer. `issueNodeId, workerId, targetId` referencing the approved target | 200 with `previewId, expiresAt, agreement, agreementHash, state`. No hold |
| `GET /api/integrations/github/previews/:previewId` | Selected worker or maintainer only | 200 with the same scoped offer and consent state |
| `POST /api/integrations/github/previews/:previewId/consent` | Selected worker. `agreementHash, choice` with `accept` or `decline` | 200 with `previewId, state, expiresAt`. No hold |
| `POST /api/integrations/github/sponsorships/:id/assignments` | Maintainer confirms current consent. `previewId, agreementHash` | 201 with `jobId, assignmentId, holdId, agreementHash, version` |
| `POST /api/integrations/github/sponsorships/:id/pause` | Linked administrator. `reason` | 200 with `state, outstandingCount`. Existing work remains serviceable |
| `GET /api/jobs/:id/assignment` | Assigned worker, designated reviewer or authorized maintainer | 200 with `agreement, agreementHash, version, workState, reviewState, paymentState, dueAt, submissionId, findings, replaySummary, receiptId`. Filter private fields by role |
| `POST /api/jobs/:id/submit` (existing route) | Assigned worker. For this mode send `agreementHash, expectedVersion, deliverable, attachmentIds` | 200 with the existing submission response. Read assignment for the new version and findings |
| `POST /api/jobs/:id/decisions` | Designated maintainer or approved delegate with explicit human confirmation. `submissionId, agreementHash, expectedVersion, outcome, reason` with `accept` or `reject` | 200 with `decisionId, version, workState, paymentState` |
| `POST /api/jobs/:id/appeals` | Assigned worker. `expectedVersion, reason` for the current adverse outcome | 202 with `appealId, version, reviewState` |

The project profile and `targetId` come from an authorized setup step.
Reject free-form run instructions and caller-controlled images or URLs.
`replaySummary` is null before checks, then includes `submissionId`,
`patchDigest`, `affectedOutcome`, `baselineOutcome`, `controlOutcome`,
`reviewerReplay` and the scope-filtered run references. Distinguish
a reproduced defect from an infrastructure error. Keep attachment bytes,
raw output and private links outside public receipts and messages.

Enrollment approval, reviewer assignment and verdict entry, appeal resolutions,
funding, dispatch and reconciliation remain restricted operations. Never
generate public tools for them. The review console records `submissionId`,
`agreementHash`, `expectedVersion`, criterion ID, status, evidence reference
and reason per finding, then a single verdict of `revise`, `recommend_accept`
or `recommend_reject`. The backend derives actor and role from authentication.

### B.4 State, deadlines and retries

- Preview expires after ten minutes. Recheck access, policy, quote, capacity
  and consent on assignment. If expired, issue a new preview and require new
  consent. The worker has 48 hours from assignment to submit. An independent
  reviewer has 48 hours per submission. Allow one 24-hour correction, then
  a final review. The maintainer has 48 hours after a verdict. Expose absolute
  UTC deadlines. Pause worker deadlines during a verified service outage.
- `workState` is `assigned`, `submitted`, `revision_requested`, `accepted`,
  `rejected`, `withdrawn` or `expired`. `reviewState` is `awaiting_submission`,
  `checking`, `reviewing`, `changes_requested`, `recommended`, `escalated`,
  `appealed` or `resolved`. `paymentState` is `held`, `pending`, `uncertain`,
  `confirmed` or `released`. A released hold returns to its funding source.
  Never present it as money paid to the worker. IDs and deadlines may be
  null until applicable. `version` increases on each accepted state change.
- The reviewer cannot judge their own work. Pay once for a documented final
  verdict, including a justified rejection. Require approval of the exact
  submission by the designated human. A missed review or decision deadline
  escalates. Silence never accepts work. A different reviewer hears appeals
  filed within seven days of the adverse outcome. Preserve the hold through
  appeal resolution. An overturned decision requires fresh explicit review.
- A regression test may move the A.4 link directly from `claimed` to
  `evidence_verified` on explicit acceptance. No PR or merge is required.
  Only confirmed settlement can move it to `paid`. Removal or pause blocks
  future work without erasing existing obligations.
- Require `Idempotency-Key` on every sponsored mutation, including submission.
  Reuse it for a retry of the same command. Check authorization before
  returning a saved outcome. Same key and body return the original result,
  even after a later version change. A changed body conflicts. Require the
  latest version for a new decision. Never automatically repeat an
  unsuccessful sponsored action as an ordinary job.
- Failures return `error` and a stable `code`. Use 401 for missing identity,
  403 for forbidden actors or conflicts of interest, 404 for missing or
  concealed resources, 409 for a stale offer, version conflict, exhausted
  grant, duplicate or invalid transition, 422 for malformed sponsored inputs,
  429 for rate limits and 503 for unavailable funding or dependencies.
  Reject client-supplied payer, reward override, verdict or payout state.
  Ordinary v1 validation and status codes remain unchanged.

### B.5 Contract tests

Run the same redacted fixtures in the platform and packaged clients. Cover
an approved test, one correction, missing consent, stale targets, invalid
attachments, a test failing on both revisions, a false green, a failing
control, setup errors, flaky results, an independent replay mismatch,
revoked access, duplicate confirmation, unauthorized decisions, missed
deadlines, appeal and delayed payment. Ensure a label alone creates zero
paid activity. Check that two receipts describe one award and one confirmed
payment. Reject public artifacts
that include a webhook receiver, internal funding route, privileged review
write or private audit data. Compare A.1-A.6 and Appendix B byte for byte
between the two plans until the generated contract and fixtures take over.
