# Babelize Elements source reviews

## README-level component documentation - 2026-11-01

The repository README identifies an MIT React/Tailwind library for localization UI. It documents three components:

- `LanguageSwitcher`: locales require a code; labels, flags and RTL are detected from locale data. Uncontrolled default is the first locale, flags are off by default, label mode defaults to English, and selection invokes `onValueChange` once. Useful in Flozio navigation when locale selection is required.
- `PhoneInput`: empty uncontrolled default, US default country, flags on by default; callback receives the entered phone and country and runs on typing or country change. Ref and standard input props (including name/required) pass through.
- `NavBar`: plain `<a>` links unless `linkComponent` is passed for router navigation; supports logo, links, locale selector and CTA.

The repository README says there are more component possibilities (translation widgets, locale pickers, pluralization UI, RTL patterns, date/time and currency inputs) but those are contribution ideas, not established published components. A third-party directory lists four entries, while accessible official README names three; the official docs site could not be opened to reconcile the extra item.

The component implementations live under the public repo's `src` tree, but GitHub tree/blob payload requests returned cache misses, the docs site returned an inaccessible-URL error, and local Git networking is blocked. Therefore this records README/API evidence only: 0 implementation modules source-reviewed and no source hash/revision pinned. Exact cursor: restore official docs/repo source access, reconcile exact item inventory, then inspect flavors and component internals. Live verification: 0.
