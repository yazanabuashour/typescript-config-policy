import * as NodeAssert from "node:assert/strict";
import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import NodeTest from "node:test";
import * as NodeURL from "node:url";

const root = NodePath.dirname(NodePath.dirname(NodeURL.fileURLToPath(import.meta.url)));

const tsc = NodePath.join(root, "node_modules", "typescript", "bin", "tsc");

const profiles = {
  "base.json": {
    strict: true,
    allowUnreachableCode: false,
    allowUnusedLabels: false,
    exactOptionalPropertyTypes: true,
    forceConsistentCasingInFileNames: true,
    noFallthroughCasesInSwitch: true,
    noImplicitOverride: true,
    noImplicitReturns: true,
    noPropertyAccessFromIndexSignature: true,
    noUncheckedIndexedAccess: true,
    noUncheckedSideEffectImports: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    skipLibCheck: false,
    useUnknownInCatchVariables: true,
  },
  "portable.json": {
    erasableSyntaxOnly: true,
    isolatedModules: true,
    verbatimModuleSyntax: true,
  },
  "node.json": {
    module: "nodenext",
    moduleResolution: "nodenext",
  },
  "node-ts-source.json": {
    allowImportingTsExtensions: true,
    rewriteRelativeImportExtensions: true,
  },
  "bundler.json": {
    allowImportingTsExtensions: true,
    module: "preserve",
    moduleResolution: "bundler",
    noEmit: true,
  },
};

NodeTest("packaged profiles export cleanly and compose through node_modules", () => {
  const directory = NodeFS.mkdtempSync(
    NodePath.join(NodeOS.tmpdir(), "typescript-config-package-test-"),
  );

  try {
    const installed = NodePath.join(directory, "node_modules", "@yazanabuashour", "tsconfig");
    NodeFS.mkdirSync(NodePath.dirname(installed), { recursive: true });
    NodeFS.symlinkSync(root, installed, "junction");

    NodeFS.writeFileSync(NodePath.join(directory, "index.ts"), "export {};\n");

    for (const [profile, expected] of Object.entries(profiles)) {
      const config = NodePath.join(directory, "tsconfig.json");
      NodeFS.writeFileSync(
        config,
        `${JSON.stringify({ extends: `@yazanabuashour/tsconfig/${profile}`, files: ["index.ts"] })}\n`,
      );

      const result = NodeChildProcess.spawnSync(tsc, ["--showConfig", "-p", config], {
        encoding: "utf8",
      });

      NodeAssert.equal(result.status, 0, result.stdout + result.stderr);
      const resolved = JSON.parse(result.stdout);
      const inherited = { ...profiles["base.json"] };

      if (profile !== "base.json") Object.assign(inherited, profiles["portable.json"]);

      if (profile === "node-ts-source.json") Object.assign(inherited, profiles["node.json"]);
      Object.assign(inherited, expected);

      for (const [option, value] of Object.entries(inherited)) {
        NodeAssert.deepEqual(resolved.compilerOptions[option], value, `${profile}: ${option}`);
      }
    }
  } finally {
    NodeFS.rmSync(directory, { recursive: true, force: true });
  }
});

NodeTest("shared profiles omit consumer-owned project settings", () => {
  const forbidden = [
    "composite",
    "declaration",
    "incremental",
    "jsx",
    "lib",
    "outDir",
    "paths",
    "plugins",
    "rootDir",
    "target",
    "types",
  ];

  for (const profile of Object.keys(profiles)) {
    const config = JSON.parse(NodeFS.readFileSync(NodePath.join(root, profile), "utf8"));

    for (const option of forbidden) {
      NodeAssert.equal(config.compilerOptions?.[option], undefined, `${profile}: ${option}`);
    }

    for (const field of ["exclude", "files", "include", "references"]) {
      NodeAssert.equal(config[field], undefined, `${profile}: ${field}`);
    }
  }
});
