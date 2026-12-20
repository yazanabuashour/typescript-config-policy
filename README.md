# TypeScript configuration policy

> [!WARNING]
> **Superseded by [typescript-lint-policy](https://github.com/yazanabuashour/typescript-lint-policy).**
> All five TypeScript profiles (`base.json`, `portable.json`, `node.json`,
> `node-ts-source.json`, and `bundler.json`) now ship inside
> `@yazanabuashour/oxlint-config` at
> `@yazanabuashour/oxlint-config/tsconfig/<profile>.json`, starting at commit
> [`030ef0a278a563f5658375bd179ad05b8f1a4972`](https://github.com/yazanabuashour/typescript-lint-policy/commit/030ef0a278a563f5658375bd179ad05b8f1a4972).
> This repository stays intact so historical commit pins keep resolving; make
> new profile changes in `typescript-lint-policy`.
>
> Follow these steps to migrate from `@yazanabuashour/tsconfig`:
>
> 1. Pin `@yazanabuashour/oxlint-config` to commit
>    `030ef0a278a563f5658375bd179ad05b8f1a4972` or newer in `devDependencies`.
>    Follow the
>    [typescript-lint-policy consumer guide](https://github.com/yazanabuashour/typescript-lint-policy/blob/main/docs/consumer.md)
>    for peer versions and `.npmrc`.
> 2. Replace the `@yazanabuashour/tsconfig` prefix in every `extends` entry with
>    `@yazanabuashour/oxlint-config/tsconfig` and keep the same profile filename.
> 3. Remove `@yazanabuashour/tsconfig` and refresh the lockfile.

Strict, dependency-free TypeScript configuration profiles distributed from this
[public GitHub repository](https://github.com/yazanabuashour/typescript-config-policy).
Use TypeScript 7 or newer. The profiles use the [MIT license](LICENSE); there is
no registry package.

## Choose a profile

Extend the profile that matches your toolchain. Each profile inherits the checks
of its parent; follow the file links for the exact compiler options.

| Profile                                    | Parent          | Use when                                                                         |
| ------------------------------------------ | --------------- | -------------------------------------------------------------------------------- |
| [base.json](base.json)                     | —               | You need semantic safety checks without shared module or emit settings.          |
| [portable.json](portable.json)             | `base.json`     | Your tools strip TypeScript syntax without TypeScript emitting JavaScript.       |
| [node.json](node.json)                     | `portable.json` | You use NodeNext modules and module resolution.                                  |
| [node-ts-source.json](node-ts-source.json) | `node.json`     | You use local `.ts` imports in Node source; emitted imports are rewritten.       |
| [bundler.json](bundler.json)               | `portable.json` | A bundler resolves modules and owns JavaScript output; TypeScript does not emit. |

## Install and configure

Pin `@yazanabuashour/tsconfig` to a reviewed full 40-character commit of this
repository in `devDependencies`:

```json
{
  "devDependencies": {
    "@yazanabuashour/tsconfig": "https://github.com/yazanabuashour/typescript-config-policy/archive/<full-commit>.tar.gz"
  }
}
```

With npm 12+, add `allow-remote=root` to the consumer's `.npmrc` so npm allows
root-declared archive URLs while keeping transitive remote URLs blocked.

Then extend one profile in the consumer's `tsconfig.json`:

```json
{
  "extends": "@yazanabuashour/tsconfig/node-ts-source.json",
  "compilerOptions": {
    "target": "ES2024",
    "lib": ["ES2024"],
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts"]
}
```

This Node example needs `@types/node` in the consumer. For ES module source, set
`"type": "module"` in the consumer's `package.json`. Set `noEmit` locally when Node
or another tool loads the source; `node-ts-source.json` also supports TypeScript
emit. Only `bundler.json` requires `noEmit` in the shared policy.

Keep project-specific settings in the consumer:

- `target`, `lib`, global `types`, JSX, and framework options;
- declarations, source maps, `rootDir`, and `outDir`;
- `paths`, project references, `files`, `include`, and `exclude`;
- language-service plugins, decorators, and class-field behavior.

Override a shared rule only with a documented project-specific reason. The base
profile checks declaration files and rejects dead bindings and incomplete returns:

- Return `undefined` explicitly when a value-returning function has no result.
- Prefix an intentionally unused callback parameter with `_`; remove unused locals.
- Resolve declaration-file errors rather than blanket-skipping dependency checks.
  For a temporary `skipLibCheck` override, record the affected dependency and reason.

## Change the policy

Edit the root profiles. Keep runtime-independent checks in `base.json` and
toolchain behavior in the derived profiles.
[Configuration decisions](receipts/research.md) explains the boundaries and records
compatibility receipts.

Run `npm run check` before handing off changes. It checks formatting, type-checks
the lint configuration, runs profile and compiler contract tests, and lints the
repository. Use `npm run format` to apply formatting; the individual gates are
listed in [package.json](package.json).
