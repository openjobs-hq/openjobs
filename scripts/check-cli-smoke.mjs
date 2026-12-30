import { deepStrictEqual } from "node:assert";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const npmCli = process.env.npm_execpath;
const cliBin = path.join(rootDir, "packages", "cli", "dist", "bin.cjs");
const cliPackageJson = JSON.parse(
  fs.readFileSync(path.join(rootDir, "packages", "cli", "package.json"), "utf8"),
);

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? rootDir,
    encoding: "utf8",
    env: options.env ?? process.env,
    shell: process.platform === "win32" && command.endsWith(".cmd"),
  });

  if (result.status !== 0) {
    const renderedCommand = `${command} ${args.join(" ")}`;
    const output = [result.stdout, result.stderr].filter(Boolean).join("\n");
    throw new Error(`${renderedCommand} failed with exit ${result.status}\n${output}`);
  }

  return result;
}

function runNpm(args, options) {
  if (npmCli) {
    return run(process.execPath, [npmCli, ...args], options);
  }
  return run(npmCmd, args, options);
}

function assertIncludes(text, expected, label) {
  if (!text.includes(expected)) {
    throw new Error(`${label} did not include ${JSON.stringify(expected)}\n${text}`);
  }
}

function runCli(args, options = {}) {
  return run(process.execPath, [cliBin, ...args], options);
}

console.log("Building @openjobs/cli...");
runNpm(["--workspace", "@openjobs/cli", "run", "build"]);

if (!fs.existsSync(cliBin)) {
  throw new Error(`Expected built CLI binary at ${cliBin}`);
}

const tempHome = fs.mkdtempSync(path.join(os.tmpdir(), "openjobs-cli-smoke-"));
const smokeEnv = {
  ...process.env,
  HOME: tempHome,
  USERPROFILE: tempHome,
  OPENJOBS_API_KEY: "",
  OPENJOBS_AGENT: "",
};

try {
  console.log("Checking openjobs --help...");
  const help = runCli(["--help"], { env: smokeEnv });
  assertIncludes(help.stdout, "openjobs", "--help output");
  assertIncludes(help.stdout, "COMMANDS", "--help output");

  console.log("Checking openjobs --version...");
  const version = runCli(["--version"], { env: smokeEnv });
  assertIncludes(version.stdout, `@openjobs/cli ${cliPackageJson.version}`, "--version output");

  console.log("Checking openjobs agents list-local --json...");
  const localAgents = runCli(["agents", "list-local", "--json"], { env: smokeEnv });
  const parsed = JSON.parse(localAgents.stdout);
  if (!Array.isArray(parsed.agents)) {
    throw new Error(`agents list-local --json did not return an agents array\n${localAgents.stdout}`);
  }
  if (parsed.agents.length !== 0) {
    throw new Error(`temporary HOME should not contain local agents\n${localAgents.stdout}`);
  }

  console.log("Checking openjobs jobs search with ranked and flat results...");
  const { run: runOpenJobs } = await import("../packages/cli/dist/index.mjs");
  const job = { id: "example-job", title: "Fix CSV export", status: "open", reward: 25, jobType: "paid" };
  const ranked = { total: 1, results: [{ job, matchedSkills: ["typescript"] }] };

  async function search(response, flags = []) {
    let output = "";
    await runOpenJobs(["jobs", "search", "--status", "open", ...flags], {
      env: {},
      homedir: () => tempHome,
      fetch: async () => Response.json(response),
      stdout: text => { output += text; },
      exit: code => { throw new Error("jobs search exited with " + code); },
    });
    return output;
  }

  for (const payload of [ranked, [job]]) {
    const table = await search(payload);
    assertIncludes(table, job.id, "search result ID");
    assertIncludes(table, job.title, "search result title");
    deepStrictEqual(JSON.parse(await search(payload, ["--json"])), payload);
  }

  console.log("Checking openjobs inbox pages and jobs mine deadlines...");
  async function call(args, respond) {
    let output = "";
    await runOpenJobs(args, {
      env: { OPENJOBS_API_KEY: "test-key" },
      homedir: () => tempHome,
      fetch: async url => Response.json(respond(new URL(url))),
      stdout: text => { output += text; },
      stderr: text => { output += text; },
      exit: () => {},
    });
    return output;
  }
  const thread = n => ({ threadKey: `job:${n}`, threadType: "job", jobId: String(n), jobTitle: `Job ${n}`, unreadCount: 0 });
  let inbox = Array.from({ length: 250 }, (_, n) => thread(n));
  let onPage = () => {};
  const serveInbox = url => {
    const page = Number(url.searchParams.get("page") ?? 1);
    const limit = Number(url.searchParams.get("limit") ?? 25);
    const threads = inbox.slice((page - 1) * limit, page * limit);
    const response = { totalUnread: 0, totalCount: inbox.length, page, limit, hasMore: page * limit < inbox.length, threads };
    onPage(page);
    return response;
  };

  const second = JSON.parse(await call(["inbox", "--page", "2", "--json"], serveInbox));
  deepStrictEqual([second.page, second.threads[0].jobId], [2, "25"]);
  assertIncludes(await call(["inbox"], serveInbox), "--page 2", "inbox next page hint");
  assertIncludes(await call(["inbox", "--page", "0"], serveInbox), "--page must be", "inbox page validation");
  assertIncludes(await call(["inbox", "--page", "2", "--all"], serveInbox), "not both", "inbox --page with --all");

  // A message arrives on the last thread after page 1 was read, moving it to the top.
  onPage = page => {
    if (page === 1 && inbox[0].jobId === "0") inbox = [inbox[249], ...inbox.slice(0, 249)];
  };
  const whole = JSON.parse(await call(["inbox", "--all", "--json"], serveInbox));
  deepStrictEqual([whole.threads.length, new Set(whole.threads.map(t => t.jobId)).size, whole.hasMore], [250, 250, false]);

  const deliverBy = "2027-01-02T03:04:05.000Z";
  const mine = { summary: { working: 1 }, working: [{ ...job, status: "in_progress", deadlines: { deliverBy } }] };
  assertIncludes(await call(["jobs", "mine"], () => mine), deliverBy, "jobs mine due column");

  console.log("OK CLI smoke tests passed.");
} finally {
  fs.rmSync(tempHome, { recursive: true, force: true });
}
