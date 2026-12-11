# Third-party notices

This repository maintains its own copy of code that began elsewhere. It does
not track or sync either source.

- **anti-slop:** Most rules under `src/plugin/rules/` and `src/plugin/effect/`,
  and some helpers under `src/plugin/shared/`, derive from
  [dmmulroy/anti-slop](https://github.com/dmmulroy/anti-slop), last taken at
  revision `c44ef22ca116d0ba62a3ff663a0bd13a3f3fa40b`. That work is MIT-licensed;
  [LICENSE.anti-slop](LICENSE.anti-slop) preserves its notice. The earlier local
  adaptation that preceded that revision has no known pristine base.
- **ESLint Stylistic:** `src/plugin/padding-line/` derives from
  `padding-line-between-statements` in
  [ESLint Stylistic](https://github.com/eslint-stylistic/eslint-stylistic) at
  commit `435c3ea0fd26a5fef9042c4b36b6e165fbbf8d08`, which itself replicates
  ESLint's rule of the same name. That work is MIT-licensed;
  [LICENSE.eslint-stylistic](LICENSE.eslint-stylistic) preserves both the OpenJS
  Foundation and ESLint Stylistic notices.

Project-owned work uses [LICENSE](LICENSE). Every distribution, including
consumer snapshots, ships all three license files and this notice.
