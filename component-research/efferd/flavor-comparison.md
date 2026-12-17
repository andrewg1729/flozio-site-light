# Efferd flavor comparison

Source payload comparison between current tokenless `radix-nova` and `base-nova` endpoints. Both complete payloads are retained only in `.component-lab-cache/efferd-source/current-free/`.

- **154 flavor artifacts compared across 77 free blocks.**
- **68 blocks** are byte-identical across these engines.
- **9 blocks** differ: `app-shell-2, app-shell-3, app-shell-4, faqs-1, faqs-2, faqs-3, faqs-4, faqs-5, header-3`.
- **0 live-verified.** This is source comparison only.

## app-shell-2

Base uses the Base UI NavigationMenu render composition and bg-card surfaces; Radix uses asChild composition and Radix-specific popover surfaces. The same Product/Company mega-menu structure is present; adapter syntax and surface classes differ.

## app-shell-3

Base uses the Base UI NavigationMenu render composition and bg-card surfaces; Radix uses asChild composition and Radix-specific popover surfaces. The same Product/Company mega-menu structure is present; adapter syntax and surface classes differ.

## app-shell-4

Base uses the Base UI NavigationMenu render composition and bg-card surfaces; Radix uses asChild composition and Radix-specific popover surfaces. The same Product/Company mega-menu structure is present; adapter syntax and surface classes differ.

## faqs-1

Radix passes type="single" and collapsible; Base UI omits these props, so accordion expansion/closing defaults depend on each engine.

## faqs-2

Radix passes type="single" and collapsible; Base UI omits these props, so accordion expansion/closing defaults depend on each engine.

## faqs-3

Radix passes type="single" and collapsible; Base UI omits these props, so accordion expansion/closing defaults depend on each engine.

## faqs-4

Radix passes type="single" and collapsible; Base UI omits these props, so accordion expansion/closing defaults depend on each engine.

## faqs-5

Radix passes type="single" and collapsible; Base UI omits these props, so accordion expansion/closing defaults depend on each engine.

## header-3

Base uses the Base UI NavigationMenu render composition and bg-card surfaces; Radix uses asChild composition and Radix-specific popover surfaces. The same Product/Company mega-menu structure is present; adapter syntax and surface classes differ.

Theme path samples `nova`, `maia`, and `luma` returned the same auth-1 payload regardless of base/engine path; the path does not alter this block payload in the sample. The full set of theme names and icon customization options still needs inventory from the official customizer.
