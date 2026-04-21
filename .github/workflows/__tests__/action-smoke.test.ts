/**
 * action-smoke.test.ts
 *
 * Bun unit test that asserts the structural correctness of
 * templates/.github/workflows/dark-factory-fallback.yml.
 *
 * Does NOT run the workflow — just parses the YAML and asserts
 * key structural invariants required by the plan (S12 + S12b + AC7).
 *
 * Deferred (DO NOT ADD here):
 *   - PR trailer assertions
 *   - Fixture tests of full workflow runs via `act`
 */

import { describe, expect, it } from "bun:test";
import { readFileSync } from "fs";
import { join } from "path";
import { parse } from "yaml";

// ---------------------------------------------------------------------------
// Load and parse the YAML
// ---------------------------------------------------------------------------

const WORKFLOW_PATH = join(
  import.meta.dir,
  "..",
  "dark-factory-fallback.yml"
);

const rawYaml = readFileSync(WORKFLOW_PATH, "utf-8");
// The top-level `on` key is parsed by js-yaml / yaml as `true` (boolean) in
// some parsers because YAML 1.1 treats bare `on` as boolean true.
// The `yaml` package (YAML 1.2) preserves it as the string "on".
const workflow = parse(rawYaml) as Record<string, unknown>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type Step = {
  name?: string;
  id?: string;
  uses?: string;
  run?: string;
  "working-directory"?: string;
  if?: string;
  with?: Record<string, unknown>;
  env?: Record<string, unknown>;
};

function getSteps(): Step[] {
  const jobs = workflow["jobs"] as Record<string, { steps: Step[] }>;
  const jobNames = Object.keys(jobs);
  expect(jobNames).toHaveLength(1);
  return jobs[jobNames[0]].steps;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("dark-factory-fallback.yml — top-level structure", () => {
  it("has required top-level keys: name, on, concurrency, permissions, jobs", () => {
    expect(workflow).toHaveProperty("name");
    // `on` may be string "on" or the key "true" depending on YAML parser version;
    // we accept either form
    const hasOn =
      "on" in workflow ||
      "true" in workflow ||
      Object.prototype.hasOwnProperty.call(workflow, "on");
    expect(hasOn).toBe(true);
    expect(workflow).toHaveProperty("concurrency");
    expect(workflow).toHaveProperty("permissions");
    expect(workflow).toHaveProperty("jobs");
  });

  it("has a non-empty name", () => {
    expect(typeof workflow["name"]).toBe("string");
    expect((workflow["name"] as string).length).toBeGreaterThan(0);
  });
});

describe("dark-factory-fallback.yml — triggers (on:)", () => {
  // Get the `on` block regardless of whether the parser used "on" or true as key
  function getOn(): Record<string, unknown> {
    return (
      (workflow["on"] as Record<string, unknown>) ??
      (workflow["true"] as Record<string, unknown>) ??
      {}
    );
  }

  it("has schedule trigger with cron '0 */6 * * *'", () => {
    const on = getOn();
    expect(on).toHaveProperty("schedule");
    const schedule = on["schedule"] as Array<{ cron: string }>;
    expect(Array.isArray(schedule)).toBe(true);
    expect(schedule[0]).toHaveProperty("cron");
    expect(schedule[0].cron).toBe("0 */6 * * *");
  });

  it("has issues trigger with opened, labeled, reopened types", () => {
    const on = getOn();
    expect(on).toHaveProperty("issues");
    const issues = on["issues"] as { types: string[] };
    expect(issues.types).toContain("opened");
    expect(issues.types).toContain("labeled");
    expect(issues.types).toContain("reopened");
  });

  it("has pull_request trigger with opened, synchronize, reopened types", () => {
    const on = getOn();
    expect(on).toHaveProperty("pull_request");
    const pr = on["pull_request"] as { types: string[] };
    expect(pr.types).toContain("opened");
    expect(pr.types).toContain("synchronize");
    expect(pr.types).toContain("reopened");
  });
});

describe("dark-factory-fallback.yml — concurrency", () => {
  it("has concurrency group 'dark-factory-fallback'", () => {
    const concurrency = workflow["concurrency"] as Record<string, unknown>;
    expect(concurrency["group"]).toBe("dark-factory-fallback");
  });

  it("has cancel-in-progress: false (never cancel running dispatch)", () => {
    const concurrency = workflow["concurrency"] as Record<string, unknown>;
    expect(concurrency["cancel-in-progress"]).toBe(false);
  });
});

describe("dark-factory-fallback.yml — permissions (least-privilege)", () => {
  it("has contents: read", () => {
    const perms = workflow["permissions"] as Record<string, string>;
    expect(perms["contents"]).toBe("read");
  });

  it("has issues: write", () => {
    const perms = workflow["permissions"] as Record<string, string>;
    expect(perms["issues"]).toBe("write");
  });

  it("has pull-requests: write", () => {
    const perms = workflow["permissions"] as Record<string, string>;
    expect(perms["pull-requests"]).toBe("write");
  });

  it("does NOT have actions: write or secrets: write", () => {
    const perms = workflow["permissions"] as Record<string, string>;
    // Allowed write scopes: issues, pull-requests only
    const writeKeys = Object.entries(perms)
      .filter(([, v]) => v === "write")
      .map(([k]) => k);
    for (const key of writeKeys) {
      expect(["issues", "pull-requests"]).toContain(key);
    }
    expect(perms["actions"]).not.toBe("write");
    expect(perms["secrets"]).not.toBe("write");
  });
});

describe("dark-factory-fallback.yml — jobs structure", () => {
  it("has exactly one job", () => {
    const jobs = workflow["jobs"] as Record<string, unknown>;
    expect(Object.keys(jobs)).toHaveLength(1);
  });

  it("the single job has a steps array", () => {
    const steps = getSteps();
    expect(Array.isArray(steps)).toBe(true);
    expect(steps.length).toBeGreaterThan(0);
  });
});

describe("dark-factory-fallback.yml — step ordering and content", () => {
  it("step 1 is checkout (actions/checkout)", () => {
    const steps = getSteps();
    const checkoutStep = steps[0];
    expect(checkoutStep.uses).toMatch(/^actions\/checkout/);
  });

  it("step 2 is fleet-scan and contains /search/issues in its run script", () => {
    const steps = getSteps();
    const fleetScanStep = steps[1];
    expect(fleetScanStep.id).toBe("fleet-scan");
    expect(fleetScanStep.run).toBeDefined();
    expect(fleetScanStep.run).toContain("/search/issues");
  });

  it("fleet-scan step emits [fleet-scan] in_progress_count= log line", () => {
    const steps = getSteps();
    const fleetScanStep = steps.find((s) => s.id === "fleet-scan");
    expect(fleetScanStep).toBeDefined();
    expect(fleetScanStep!.run).toContain("[fleet-scan] in_progress_count=");
  });

  it("fleet-scan step early-exits when in_progress > 0", () => {
    const steps = getSteps();
    const fleetScanStep = steps.find((s) => s.id === "fleet-scan");
    expect(fleetScanStep!.run).toContain("early-exit");
  });

  it("step 3 is bun setup (oven-sh/setup-bun)", () => {
    const steps = getSteps();
    const bunStep = steps[2];
    expect(bunStep.uses).toMatch(/^oven-sh\/setup-bun/);
  });

  it("step 4 clones the dark-factory-template repository", () => {
    const steps = getSteps();
    const cloneStep = steps[3];
    expect(cloneStep.run).toBeDefined();
    expect(cloneStep.run).toContain("dark-factory-template");
    expect(cloneStep.run).toMatch(/git clone/);
  });

  it("step 5 runs bun install in the dispatcher directory", () => {
    const steps = getSteps();
    const installStep = steps[4];
    expect(installStep.run).toBeDefined();
    expect(installStep.run).toContain("bun install");
    // working-directory should point inside dispatcher
    expect(installStep["working-directory"]).toContain("dispatcher");
  });

  it("step 6 dispatches via dispatcher.ts (dispatch step exists)", () => {
    const steps = getSteps();
    const dispatchStep = steps.find((s) => s.id === "dispatch");
    expect(dispatchStep).toBeDefined();
    expect(dispatchStep!.run).toContain("dispatcher.ts");
  });

  it("steps are in correct order: checkout → fleet-scan → bun setup → install → dispatch", () => {
    const steps = getSteps();
    const names = steps.map((s) => s.id ?? s.uses ?? s.name ?? "");

    // Find indices
    const checkoutIdx = steps.findIndex((s) =>
      s.uses?.startsWith("actions/checkout")
    );
    const fleetScanIdx = steps.findIndex((s) => s.id === "fleet-scan");
    const bunIdx = steps.findIndex((s) => s.uses?.startsWith("oven-sh/setup-bun"));
    const installIdx = steps.findIndex((s) => s.run?.includes("bun install"));
    const dispatchIdx = steps.findIndex((s) => s.id === "dispatch");

    expect(checkoutIdx).toBeGreaterThanOrEqual(0);
    expect(fleetScanIdx).toBeGreaterThan(checkoutIdx);
    expect(bunIdx).toBeGreaterThan(fleetScanIdx);
    expect(installIdx).toBeGreaterThan(bunIdx);
    expect(dispatchIdx).toBeGreaterThan(installIdx);
  });
});

describe("dark-factory-fallback.yml — secrets handling", () => {
  it("references ANTHROPIC_API_KEY via secrets context (not hardcoded)", () => {
    const raw = rawYaml;
    // Must use ${{ secrets.ANTHROPIC_API_KEY }} syntax
    expect(raw).toContain("secrets.ANTHROPIC_API_KEY");
    // Must NOT contain a hardcoded key pattern
    expect(raw).not.toMatch(/ANTHROPIC_API_KEY:\s+sk-/);
  });

  it("references OPENAI_API_KEY via secrets context", () => {
    expect(rawYaml).toContain("secrets.OPENAI_API_KEY");
    expect(rawYaml).not.toMatch(/OPENAI_API_KEY:\s+sk-/);
  });

  it("references PI_API_KEY via secrets context", () => {
    expect(rawYaml).toContain("secrets.PI_API_KEY");
  });

  it("dispatch step passes secrets as env vars to dispatcher", () => {
    const steps = getSteps();
    const dispatchStep = steps.find((s) => s.id === "dispatch");
    expect(dispatchStep).toBeDefined();
    const env = dispatchStep!.env as Record<string, string> | undefined;
    expect(env).toBeDefined();
    expect(Object.values(env!).some((v) => v.includes("secrets.ANTHROPIC_API_KEY"))).toBe(true);
  });
});
