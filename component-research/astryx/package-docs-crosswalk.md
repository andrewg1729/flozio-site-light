# Astryx package docs crosswalk

Pinned to v0.7.5 / `776dfd37e4de643cff05503b9eada1c31cbad7c9`. This crosswalk attaches exact published package docs modules to catalog owners and pins each file by SHA-256. Its 56 newly linked docs have been reconciled against source-reviewed owner families; see the reconciliation note below. The broader Astryx component/example denominator and full module-level CLI/story flavor closure remain open.

Newly linked modules: 56; unresolved owner mappings: 0. All 56 are now reconciled to source-reviewed family owners. The 15 Table hook docs were compared with Table implementations and authored stories; the 16 standalone support-hook docs were compared with their implementation sources and recorded in `source-reviews.md`. The remaining docs belong to component families whose implementation and story variants are already described in their owner records. This crosswalk proves doc ownership and provenance, not completion of Astryx's broader stable denominator or all 107 core-module examples.

| Package | Docs name | Catalog owner | Overview-hidden | Example descriptors | Prop groups | File | SHA-256 |
|---|---|---|---:|---:|---:|---|---|
| core | useImperativeAlertDialog | AlertDialog | no | 0 | 4 | `packages/core/src/AlertDialog/useImperativeAlertDialog.doc.mjs` | `3582dd75ed36e7165826c3aa24ed75b1ba2bf9b3c3dceaf88264044b70be1480` |
| core | useAppShellMobile | AppShell | no | 0 | 0 | `packages/core/src/AppShell/useAppShellMobile.doc.mjs` | `f2fb5fd4abf548ca52cb0d4485ed602450d753a141298871a4a970f2f1c6c39d` |
| core | useAnnounce | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useAnnounce.doc.mjs` | `0898c481841ef52163204781c612e216dd75782aaa2ee9a4934a15b2c71771a5` |
| core | useClickableContainer | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useClickableContainer.doc.mjs` | `5d91614f3c3f203b9b572f3318c640af7dc0ed9ef5518bc98d8986a923764d9a` |
| core | useClipboard | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useClipboard.doc.mjs` | `00b9e7a8b48271de78c75a78657507fe765c262a7fd6f266d78264bd7604368f` |
| core | useDevWarning | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useDevWarning.doc.mjs` | `52c5e221be62ef0141c60125968a9eddebbee3494ce634d7cb417539aa15fd15` |
| core | useGridFocus | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useGridFocus.doc.mjs` | `908967e43b8c33da95ba91e4b53ea6e378e5e31e84093160804b6716f0abb9da` |
| core | useInteractiveRole | useInteractiveRole | no | 0 | 0 | `packages/core/src/hooks/useInteractiveRole.doc.mjs` | `44681a15258cdc3a14abcd6fffbfdf2797a35acb7bfbc75028eb8bccedd55d2b` |
| core | useKeyboardHint | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useKeyboardHint.doc.mjs` | `197ba62847bd3a1bb8b2d1901f1fa2078ddc5686d01c70baac250d5545b4eb0a` |
| core | useListFocus | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useListFocus.doc.mjs` | `a9ce28264198564e9b3999b4aca9c1208e87206d363ce1b20b6f9de48f64dd90` |
| core | useMediaQuery | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useMediaQuery.doc.mjs` | `6e390ec5f6f67bc5a259516b2e0a873bdf8dd2f62a207f58c2aaea8f64631f04` |
| core | useMenuPress | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useMenuPress.doc.mjs` | `68967cb92e5ecae6a4068aa0dbd223749eb37a8bb930ad7de3992b8eefe5d227` |
| core | useMergedRefs | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useMergedRefs.doc.mjs` | `e656c5374e0804dd3ff2cbd8e64614cd6f7060a23f173a04c53956911e4bee5f` |
| core | useOverflow | useOverflow | no | 0 | 0 | `packages/core/src/hooks/useOverflow.doc.mjs` | `e6fed9e03a0066b7fcef0abf04799c54624e9b2d84d00c273f9c7a2df3a8a386` |
| core | usePressFeedback | support:hooks | no | 0 | 0 | `packages/core/src/hooks/usePressFeedback.doc.mjs` | `01ced988bf1a980281a3afc290cd0026ab5c7d0cb143eb80f2a85aa977effb50` |
| core | useScrollLock | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useScrollLock.doc.mjs` | `b0fd42358f9821a66681c0ab4bea64dff5b8efd7390eab7b6a8ad13df3e3ed2c` |
| core | useScrollOverflow | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useScrollOverflow.doc.mjs` | `30bed071101fbb128b898f28d7a853860fef1b6002d59f6c4f995ee5de055bff` |
| core | useStreamingText | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useStreamingText.doc.mjs` | `ca5a4873e2016b0b9909d92ef8fc3d039243dbd43e2912920be1d46a233c24d4` |
| core | useTreeFocus | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useTreeFocus.doc.mjs` | `d8fdd7c4fdbcc8efb64db5cc376bd370e0faa80ff5ce03db1386c7f6f035bc85` |
| core | useTypeahead | support:hooks | no | 0 | 0 | `packages/core/src/hooks/useTypeahead.doc.mjs` | `338d9b1d5ff33c825fc7a80753897570df36b3ccfd20ff8287447b83efb70af9` |
| core | usePopover | core:Popover | no | 0 | 0 | `packages/core/src/Popover/usePopover.doc.mjs` | `9189a7fdec7c8d5f95017a9526c05b14228a912372c4090c7da5b2d2c089e825` |
| core | TableBody | core:TableBody | yes | 0 | 2 | `packages/core/src/Table/TableBody.doc.mjs` | `da5aa1641061498cf964940fb3a81c125aba19a384fcfe422a7b3cdeefed8d35` |
| core | TableCell | core:TableCell | yes | 0 | 1 | `packages/core/src/Table/TableCell.doc.mjs` | `0e87604a78fb8a88a9e5da416bd1dd6020dbbec291de8e42cee5dfc228e8fee5` |
| core | TableFooter | core:TableFooter | yes | 0 | 2 | `packages/core/src/Table/TableFooter.doc.mjs` | `a340c8546140f2f9f6dd61e9f91b667c4a6ffba89ddcb52e537efcc206d7d6ff` |
| core | TableHeader | core:TableHeader | yes | 0 | 2 | `packages/core/src/Table/TableHeader.doc.mjs` | `652abfeed436f7f5477e74f09ff83bd79c798711528afa6802cb2ef7bd5dc17c` |
| core | TableHeaderCell | core:TableHeaderCell | yes | 0 | 1 | `packages/core/src/Table/TableHeaderCell.doc.mjs` | `930351fcb16952a74b753881aa70cc7756588de7583203579ac59f8ff98ee237` |
| core | TableRow | core:TableRow | yes | 0 | 1 | `packages/core/src/Table/TableRow.doc.mjs` | `a266cea74744cbda2fe7efb5f70d63de072ad43e2cc538dbb2713b367ec2bf51` |
| core | TableSelectionToolbar | core:TableSelectionToolbar | no | 0 | 8 | `packages/core/src/Table/TableSelectionToolbar.doc.mjs` | `bb10ec0162865b6e72779dc9826459b79afd46d4d9d161374967b76f2bdfe1d8` |
| core | Heading | Heading | no | 0 | 15 | `packages/core/src/Text/Heading.doc.mjs` | `0c5b5bf52e5382a7b01af1f5ecec0e9b3ded9fa1c563e66143b03e79d51b2e28` |
| core | useToast | core:ToastViewport | no | 0 | 0 | `packages/core/src/Toast/useToast.doc.mjs` | `7e564fd592b777a3ab00fb8142fe7fae308ab83ddd41b9863d1971fe70840582` |
| charts | Chart | charts:Chart | no | 2 | 20 | `packages/charts/src/Chart.doc.mjs` | `06bf0a6fdee57f3614261bf3183cb90f402f0e60d47655acf724d3990500a3f3` |
| charts | ChartAxis | charts:ChartAxis | yes | 2 | 8 | `packages/charts/src/ChartAxis.doc.mjs` | `f04be005d48e68595ede687f4d79b896b840b0a8884cd679fcb6c7a8020d01c2` |
| charts | ChartGrid | charts:ChartGrid | yes | 2 | 3 | `packages/charts/src/ChartGrid.doc.mjs` | `4b50a8a48c5ec7add53e7bafb69abb9865c5c8f499e937c5728024905fb45b34` |
| charts | ChartLegend | charts:ChartLegend | yes | 2 | 3 | `packages/charts/src/ChartLegend.doc.mjs` | `ba6198bb9128ed67c95fba3786e9079f966a757cb8d1b574b44d6db03de21d07` |
| charts | ChartSwatch | charts:ChartSwatch | yes | 2 | 2 | `packages/charts/src/ChartSwatch.doc.mjs` | `25b6bcf6dadb1ab8496e2f0431f5aac9d79fe54c1a3f2cdac85b7d13fa3567b5` |
| charts | ChartTooltip | charts:ChartTooltip | yes | 2 | 5 | `packages/charts/src/ChartTooltip.doc.mjs` | `2f8431b63c5e61ceded81c85935c514419972890d0c8dffb6aab331596e5ea88` |
| lab | ThreeDBar | lab:ThreeDBar | no | 0 | 0 | `packages/lab/src/ThreeD/ThreeDBar.doc.mjs` | `cd05ccf79e862339cf50afc13eb7556f32a942b7416d118d63f796e45d61e49f` |
| lab | ThreeDChart | lab:ThreeDChart | no | 0 | 0 | `packages/lab/src/ThreeD/ThreeDChart.doc.mjs` | `061549f1e27976ff86577f9992b303a9100cdaed5ce29ec0827853880aa27614` |
| lab | ThreeDScatter | lab:ThreeDScatter | no | 0 | 0 | `packages/lab/src/ThreeD/ThreeDScatter.doc.mjs` | `6af13afa7e08ad3c88966edacbb82bf9ddc581de373611d5d1307344c878e2bc` |
| lab | ThreeDScatterGL | lab:ThreeDScatterGL | no | 0 | 0 | `packages/lab/src/ThreeD/ThreeDScatterGL.doc.mjs` | `3cc1677e65ff964c1ac7e402190832148f4c3722c0b812a73aed54544cfd91a6` |
| lab | ThreeDSurface | lab:ThreeDSurface | no | 0 | 0 | `packages/lab/src/ThreeD/ThreeDSurface.doc.mjs` | `fd3fc6cd638ac23992bf39713efb771fd5cf98b8087732f118fc2eefd416f507` |
| core | useTableColumnResize | core:Table | no | 0 | 5 | `packages/core/src/Table/useTableColumnResize.doc.mjs` | `855ecf95b5445b3affc4541647e42b17465aaf891fc032f7520aca8af42ee331` |
| core | useTableColumnSettings | core:Table | no | 0 | 4 | `packages/core/src/Table/useTableColumnSettings.doc.mjs` | `fec9b049d338f2851954866c67ae521edc746fa53bde3fb9881c07e76ceb18ac` |
| core | useTableFiltering | core:Table | no | 0 | 3 | `packages/core/src/Table/useTableFiltering.doc.mjs` | `cdd83208599ef1134ff6beb93ec486b1bf36f2bd6272bf2c5ab5851669b59e35` |
| core | useTableFilterState | core:Table | no | 0 | 1 | `packages/core/src/Table/useTableFilterState.doc.mjs` | `1e50086708da6ecf56a6e1d1d5ed126f5d5af1bb4abeda48c4f1d3bf6c8e766f` |
| core | useTableGroupedRows | core:Table | no | 0 | 7 | `packages/core/src/Table/useTableGroupedRows.doc.mjs` | `0223625618f0c6fbf5347ee6ad78ece53bbe92f6957657b565caa6e78f016e8e` |
| core | useTablePagination | core:Table | no | 0 | 12 | `packages/core/src/Table/useTablePagination.doc.mjs` | `55d399231429d3e188d6b99abb946a8058e2448418964dadd2917b0be864ee6d` |
| core | useTableRowExpansion | core:Table | no | 2 | 8 | `packages/core/src/Table/useTableRowExpansion.doc.mjs` | `ccb36f6deb31f5477f59d6217375dec64889fa41048e0238f1ba3cbe4e202897` |
| core | useTableRowIndex | core:Table | no | 0 | 4 | `packages/core/src/Table/useTableRowIndex.doc.mjs` | `321b3732d069df0857b85963cc713009a50175f73c3a6d9fcbaf01e77cb337fa` |
| core | useTableRowStatus | core:Table | no | 0 | 1 | `packages/core/src/Table/useTableRowStatus.doc.mjs` | `036de1c13f7c23a10e7563437fb1248866a39559b278b1d05c999ca0445667ab` |
| core | useTableSelection | core:Table | no | 2 | 9 | `packages/core/src/Table/useTableSelection.doc.mjs` | `a9e187b30b920cd39c300767276607550b724fec59a62b87547db7b54489187c` |
| core | useTableSelectionState | core:Table | no | 0 | 6 | `packages/core/src/Table/useTableSelectionState.doc.mjs` | `c2108179ddc655c02912d941a4a24a8bb5aa4128a0f32615cef6584a40833198` |
| core | useTableSortable | core:Table | no | 0 | 4 | `packages/core/src/Table/useTableSortable.doc.mjs` | `710047938fbd39209af5b4014f5e22fd7e8304f2fcc5baf94712cadfc9ecf228` |
| core | useTableStickyColumns | core:Table | no | 0 | 2 | `packages/core/src/Table/useTableStickyColumns.doc.mjs` | `530fd495d8cdd15b0ae94d2b28f6a19a5bb19550e5aebb98b5c657333a9fca30` |
| core | useTableTreeData | core:Table | no | 1 | 10 | `packages/core/src/Table/useTableTreeData.doc.mjs` | `062fe4e0fd593c1fa59617552aefe108ecbd0cf420619c2229da16da4397b423` |
| core | useTableTreeState | core:Table | no | 0 | 10 | `packages/core/src/Table/useTableTreeState.doc.mjs` | `52306bc520ca3f93c876128404767974295f80f30a12e505397078770bf2cdee` |
