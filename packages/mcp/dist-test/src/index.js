#!/usr/bin/env node
export { OpenJobsMcpServer, runStdioServer } from "./server.js";
export { createToolDefinitions } from "./tools.js";
export { loadConfig, saveCredentials, clearCredentials, redactDeep, redactSecret } from "./config.js";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { runStdioServer } from "./server.js";
// True when this file is the program being run. The installed `openjobs-mcp`
// and `mcp-server-openjobs` commands (and `npx @openjobs/mcp`) are symlinks
// into node_modules/.bin, so argv[1] has to be resolved before comparing.
function isEntryPoint() {
    const invoked = process.argv[1];
    if (!invoked)
        return false;
    try {
        return realpathSync(invoked) === realpathSync(fileURLToPath(import.meta.url));
    }
    catch {
        return false;
    }
}
if (isEntryPoint()) {
    runStdioServer().catch((err) => {
        console.error(err instanceof Error ? err.message : String(err));
        process.exitCode = 1;
    });
}
