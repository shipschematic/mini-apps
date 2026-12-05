# Packages

Add a package here only when at least two apps need the same JavaScript or TypeScript code. An empty workspace is intentional.

## Deep-module convention

Layout (copy `packages/example/`):

```
packages/<name>/
  index.ts        # entry point (public)
  client.ts       # optional extra entry point
  lib/            # implementation (private)
  tests/          # tests + fixtures (private)
```

Rules:

- **Import only through entry points** (root files). Never import from `packages/<name>/lib/*` or any other subfolder outside the package.
- **Entry points, not barrels.** Expose several small root entry points instead of re-exporting a whole subtree from one giant `index.ts`.
- **Packages are flat.** One immediate child per package under `packages/`; internals may nest freely.
- **Tests import entry points.** Tests under `tests/` import `../index` (or another root entry point), not internal files.

Check boundaries:

```bash
pnpm run lint:boundaries
```
