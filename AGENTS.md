# TypeScript configuration policy

This repository is superseded by `yazanabuashour/typescript-lint-policy`
(`@yazanabuashour/oxlint-config`), which ships all five TypeScript profiles at
`@yazanabuashour/oxlint-config/tsconfig/<profile>.json` starting at commit
`030ef0a278a563f5658375bd179ad05b8f1a4972`. Do not add new policy changes here;
make them in `typescript-lint-policy` instead. Keep the five root profiles and
tests intact so historical commit pins remain valid.

This public GitHub repository exports strict, portable TypeScript configuration
profiles under the MIT license. Consumers pin `@yazanabuashour/tsconfig` to a
full commit of this repository in `devDependencies` and extend a profile from
`@yazanabuashour/tsconfig/<profile>.json`. Keep `private: true` in `package.json`
to block npm registry publication; it does not control GitHub visibility. Do not
publish this package to a registry or add consumer-specific settings to the
shared profiles.

## Profiles

- `base.json` owns runtime-independent semantic safety checks.
- `portable.json` adds rules for source that tools can strip without TypeScript
  emitting JavaScript.
- `node.json` adds NodeNext module behavior.
- `node-ts-source.json` adds the `.ts` import convention used by source-loaded
  Node applications.
- `bundler.json` adds no-emit bundler module behavior.

Keep `target`, `lib`, `types`, JSX, emit paths, declarations, framework plugins,
project references, path aliases, decorators, and environment globals in each
consumer. A shared option must have the same meaning in every supported runtime.

Use Node.js 22.19 or newer and install with `npm ci`. Run `npm run check` before
committing or handing off.
