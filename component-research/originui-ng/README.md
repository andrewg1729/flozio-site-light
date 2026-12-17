# Origin UI NG research

- Official site: [originui-ng.com](https://www.originui-ng.com/)
- Official repository: [radix-ng/origin-ui](https://github.com/radix-ng/origin-ui)
- Source pinned at `d785a610f510f5197a145f8c1a24249309bacd2d`, retrieved 2026-10-27.
- Repository license: MIT. The README separately says tutorial/demo components may not be redistributed or resold; original source remains in the ignored `.component-lab-cache/originui-ng-source/`. Tracked research contains metadata, hashes, source links, and analysis.
- This is the Angular fork, not the React Origin UI project. It uses Angular 20, Tailwind CSS 4, Radix NG 0.50.0, and Angular CDK where needed. The repository itself calls the project work in progress.
- Pinned registry inventory: 25 `registry:ui` components, 175 `registry:component` examples, one library utility, and three package-only component folders absent from the registry (`calendar-rac`, `cropper`, `collapsible`). Package-only folders are separately accounted for and are not counted as published UI components.
- Shared component source review: 25/25 complete. Example source review: 175/175. Live verification: 0. Package-only source review: complete.
- The catalog records source file paths and SHA-256 hashes. `shared-component-reviews.md` contains the source analysis for the 25 reusable Angular components; `source-reviews.md` tracks each example as it is completed.

Source inference and live rendering evidence are separate. No long browser checks are part of the current workflow.

- Package-only components: 3/3 source-reviewed; see [package-only-component-reviews.md](package-only-component-reviews.md).

- Source-goal status: complete for all published free-scope registry items and separately inventoried package-only wrappers; Base/Radix flavor comparison is not applicable to this single Angular implementation. Live verification remains 0.
- Standout: cropper-00 combines avatar selection, a modal crop/zoom workspace and canvas JPEG output; plausible only for a real profile-photo editing workflow, after wiring cancel, persistence and object-URL cleanup.
