#!/usr/bin/env bun
// Thin proxy: forwards to the dark-factory dispatcher's archon-bridge entrypoint.
// The real bridge lives outside the target repo (in the dark-factory-template install)
// so updating the bridge doesn't require a commit to every target repo.
import { spawn } from "node:child_process";

const BRIDGE = "/home/dhajczuk/Documents/Projects/dark-factory-template/dispatcher/archon-bridge.ts";

const child = spawn("bun", [BRIDGE], {
  stdio: "inherit",
  env: { ...process.env },
});

child.on("exit", (code) => process.exit(code ?? 1));
