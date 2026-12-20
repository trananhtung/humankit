# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.2] - 2026-12-20

### Fixed

- `relativeTime` and `bytes` chose the unit before rounding, so values just below a
  unit boundary came out as "60 seconds ago", "24 hours ago", "1000 KB" or "1024 KiB".
  They now step up to the next unit: "1 minute ago", "yesterday", "1 MB", "1 MiB"
  ([#5](https://github.com/trananhtung/humankit/issues/5)).

## [0.1.0] - 2026-06-22

### Added

- `bytes(value, options?)` — human-readable file sizes (decimal or binary,
  configurable decimals/space) and `parseBytes(string)` for the reverse.
- `duration(ms, options?)` — "1m 30s" / "1 minute 30 seconds" with `parts` and
  `long` options; skips zero units.
- `relativeTime(date, options?)` — "3 hours ago" / "in 2 days" / "yesterday" via
  the built-in `Intl.RelativeTimeFormat`, with `now`, `locale`, and `numeric`.
- `compactNumber(value, options?)` — "1.2K" / "1.5M" via `Intl.NumberFormat`.
- `ordinal(value)` — English ordinal suffixes ("1st", "22nd").
- ESM + CJS builds, types, and CI across Node 18 / 20 / 22.
