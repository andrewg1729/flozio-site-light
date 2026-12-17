# Astryx Storybook source crosswalk

Pinned to v0.7.5 / `776dfd37e4de643cff05503b9eada1c31cbad7c9`. Inventory: 259 Storybook files discovered; 240 are source-linked to catalog owners, 19 a11y/interaction fixtures crosswalked with candidate owners, and 0 supplemental stories remain pending disposition. The 107 stable core export modules map to 102 direct module story files; HStack/VStack use Stack stories, while BaseProps, InteractiveRoleContext and SizeContext are nonvisual support exports.

The remaining supplemental files below are crosswalked by file, candidate owner, SHA-256 and scope. These are **not automatically counted as reviewed component flavors**: each pending detailed source comparison must establish whether it is a published configuration, an accessibility/interaction fixture, a cross-component example, or an out-of-scope support story.

| Storybook source | Candidate owner | Preliminary scope | SHA-256 |
| --- | --- | --- | --- |
| `apps/storybook/stories/AlertDialogA11y.stories.tsx` | AlertDialog | a11y/interaction fixture; supporting validation, not visual flavor | `8e987ec2e547597ae73484780c6b39b6c00131cc36f28bda23a55bf28dcf3226` |
| `apps/storybook/stories/BreadcrumbsA11y.stories.tsx` | Breadcrumbs | a11y/interaction fixture; supporting validation, not visual flavor | `41f3f32d04dd5ede7eb42f37657c07f83ae4e730db87ae6d5e43dca16af8ed4b` |
| `apps/storybook/stories/ButtonA11y.stories.tsx` | Button; IconButton; ClickableCard | a11y/interaction fixture; supporting validation, not visual flavor | `da54209e43443af974798a524ac9a993e80696291c31572dc070914d27600705` |
| `apps/storybook/stories/CalendarGridA11y.stories.tsx` | Calendar | a11y/interaction fixture; supporting validation, not visual flavor | `23378111c5215d18c5b46012e244981ec4a6cb8935705be74e6a5f2dd7a760ca` |
| `apps/storybook/stories/CarouselA11y.stories.tsx` | Carousel | a11y/interaction fixture; supporting validation, not visual flavor | `f402a6ed92f885b8d20cc2582343b1225d91fcfe0cb80db5d4a4e2e949f9b6e3` |
| `apps/storybook/stories/CheckboxA11y.stories.tsx` | CheckboxInput; CheckboxList | a11y/interaction fixture; supporting validation, not visual flavor | `9fca0d52b414380c14559dc356715867027e1a7603ee98a7c19a009f37f170d0` |
| `apps/storybook/stories/ComboboxA11y.stories.tsx` | Selector | a11y/interaction fixture; supporting validation, not visual flavor | `85c48cd2bec2246dba681fc800d17bc8423c30b515ef198c8f2fc0a27b3d4e67` |
| `apps/storybook/stories/ListboxA11y.stories.tsx` | Selector; MultiSelector | a11y/interaction fixture; supporting validation, not visual flavor | `b6a73ca9c83649a6c2e92ee294e9702fc5e2d84e96572b8fe780ef2c613314dd` |
| `apps/storybook/stories/MenuA11y.stories.tsx` | DropdownMenu | a11y/interaction fixture; supporting validation, not visual flavor | `95926a3769aeebaebba3e7510c554ad506a57c1ab911e55f1e37aa18ea6162fb` |
| `apps/storybook/stories/MenuButtonA11y.stories.tsx` | DropdownMenu; MoreMenu | a11y/interaction fixture; supporting validation, not visual flavor | `5f12db93f7fa672702ac04cdee2cc38b26a43599b657636f5481c5e63367dd2d` |
| `apps/storybook/stories/DisabledTriggerFocusA11y.stories.tsx` | Selector; ComplexSelector | a11y/interaction fixture; supporting validation, not visual flavor | `74dddbd2462b86784296c0f8c99c6dd67fe8f4fa6ee030e3f377ff915dfc8353` |
| `apps/storybook/stories/MenuPressShadowRootA11y.stories.tsx` | Selector; ContextMenu | a11y/interaction fixture; supporting validation, not visual flavor | `0ef8fb539bd20fcdcd60dd512a1a77e283adbe99b2fac4dda211a2fda685cf77` |
| `apps/storybook/stories/PopoverSecondDocumentA11y.stories.tsx` | Popover | a11y/interaction fixture; supporting validation, not visual flavor | `b7be3e6ad52067800f7c5be76dfb7de68a59fc478a09a00942e4851c3d210cfe` |
| `apps/storybook/stories/ProgressbarA11y.stories.tsx` | ProgressBar | a11y/interaction fixture; supporting validation, not visual flavor | `173783f0eec8aa86946bcc796e73559e51c3f38abe7352de86be49b2242f6013` |
| `apps/storybook/stories/RadioGroupA11y.stories.tsx` | RadioList | a11y/interaction fixture; supporting validation, not visual flavor | `49bf764894d0c287d58deaae66873ae715c2b1ca3ee588ff1fa2595ce1dae4bc` |
| `apps/storybook/stories/SelectorEmptyStateA11y.stories.tsx` | Selector | a11y/interaction fixture; supporting validation, not visual flavor | `92e6f0ca61432f51af2f55cecf1e740c9e2195d6c606a95b264c0c3c85c2efc2` |
| `apps/storybook/stories/SliderA11y.stories.tsx` | Slider | a11y/interaction fixture; supporting validation, not visual flavor | `6ea5e701e38047206adcdd3443fe3b97d854a3de69591fc2a8bdf130549338b1` |
| `apps/storybook/stories/TabsA11y.stories.tsx` | TabList | a11y/interaction fixture; supporting validation, not visual flavor | `b6ae18d29b8c528fd91d7497bc2f863c39d2a542bc017a28bdf3bcfab5dc164a` |
| `apps/storybook/stories/WindowSplitterA11y.stories.tsx` | Resizable | a11y/interaction fixture; supporting validation, not visual flavor | `b0e5be4a58e668899ae62c7bdf38db704fa9f04d25b2f33253212ae5878da0a1` |

No source body is sent to external models. These hashes establish the exact source pin only, not the completion of the individual reviews.
