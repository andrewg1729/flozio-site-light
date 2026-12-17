# Shadcn Studio: current-site inventory snapshot

- Checked: 2026-10-31.
- Official listing: https://shadcnstudio.com/components
- Pinned, source-reviewed repository inventory: 659 registry payloads at `72a20331970218848103184b61e1efa9d0e08dea` (600 component, 37 block, 22 style records).
- Current page headline: “1000+” component variants. Its 58 listed family counts sum to 902; the Button documentation separately describes 17 animated button variants. These published totals are not arithmetically reconciled on the page, so neither 902 nor 1,000+ is treated as an exact source inventory.
- The current docs page labels these 27 family links “New,” none of which appears as an exact family in the pinned component catalog: Aspect Ratio (7), Autocomplete (10), Carousel (12), Code Block (7), Command (14), Context Menu (9), Drawer (15), KBD (8), Label (9), List (10), Menubar (8), Navigation Menu (9), Phone Input (9), Progress (23), Rating (8), Resizable (9), Kanban (4), Scroll Area (6), Separator (14), Skeleton (12), Slider (19), Sortable (5), Spinner (10), Stepper (12), Toggle (14), Toggle Group (16), Typography (15). Treat these as docs-listed, source-missing scope until pinned implementations are available; their counts are official page labels, not independent variants verified in source.
- The category page also lists the previously reviewed families, with Button now shown as 55 versus 47 component payloads in the pinned manifest. This is an explicit current-site/pinned-source mismatch.
- Official CLI docs state the `@shadcn-studio` registry is free-only while category registries contain a mixture of free and premium entries; premium installation requires credentials. The public docs say only part of extended variants are on the free tier. No per-item access map is present in the pinned `registry.json`, and the web-accessible docs do not identify which variants are free. The free-scope denominator remains unknown.
- Source access decision: all 659 pinned payloads are reviewed. Current-site additions and exact per-item tier membership are not recoverable from the pinned public source with available access; do not invent component records or claim current-site source completion. Keep the missing inventory/tier mapping parked until a public source map or authorized access is available.

## Official family counts shown on the current components page

| Family | Count | Family | Count |
|---|---:|---|---:|
| Accordion | 16 | Alert | 30 |
| Aspect Ratio | 7 | Autocomplete | 10 |
| Avatar | 21 | Badge | 24 |
| Breadcrumb | 8 | Button | 55 |
| Button Group | 16 | Calendar | 25 |
| Card | 17 | Carousel | 12 |
| Checkbox | 19 | Code Block | 7 |
| Collapsible | 10 | Combobox | 14 |
| Command | 14 | Context Menu | 9 |
| Data Table | 13 | Date and Time Picker | 13 |
| Dialog | 26 | Drawer | 15 |
| Dropdown Menu | 16 | Form | 10 |
| Input | 46 | Input Mask | 6 |
| Input OTP | 10 | KBD | 8 |
| Label | 9 | List | 10 |
| Menubar | 8 | Navigation Menu | 9 |
| Pagination | 15 | Phone Input | 9 |
| Popover | 15 | Progress | 23 |
| Radio Group | 15 | Rating | 8 |
| Resizable | 9 | Kanban | 4 |
| Scroll Area | 6 | Select | 38 |
| Separator | 14 | Sheet | 7 |
| Skeleton | 12 | Slider | 19 |
| Sonner | 20 | Sortable | 5 |
| Spinner | 10 | Stepper | 12 |
| Switch | 20 | Table | 16 |
| Tabs | 29 | Textarea | 21 |
| Toggle | 14 | Toggle Group | 16 |
| Tooltip | 17 | Typography | 15 |

No live component rendering was performed. This file records a documentation inventory and source-access boundary, not component behavior.
