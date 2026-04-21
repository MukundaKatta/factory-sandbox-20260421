#!/usr/bin/env bun
// Flood-cap pre-check: rejects triage if author has >3 issues today.
// Thin proxy to the dark-factory dispatcher's flood-cap module.
import { checkFloodCap } from "/home/dhajczuk/Documents/Projects/dark-factory-template/dispatcher/flood-cap";

const author = process.env.ARCHON_ISSUE_AUTHOR ?? "";
const owner = process.env.ARCHON_REPO_OWNER ?? process.env.ARCHON_REPO_PATH?.split("/").pop() ?? "";

const result = await checkFloodCap({ author, owner });

console.log(JSON.stringify(result));
process.exit(result.action === "skip" ? 2 : 0);
