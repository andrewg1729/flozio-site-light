$ErrorActionPreference='Stop'
$c=Get-Content 'component-research/mvp-subha/catalog.json' -Raw -Encoding UTF8|ConvertFrom-Json
$out=[System.Collections.Generic.List[string]]::new()
$out.Add('# MVP Subha Blocks source review')
$out.Add('')
$out.Add("Pinned commit: $($c.sourceRevision); source https://github.com/subhadeeproy3902/mvpblocks; BSD-3-Clause. Scope reconciled: $($c.counts.registryUi) UI primitives, $($c.counts.registryBlocks) blocks/examples, $($c.counts.registryHooks) hooks, and $($c.counts.registryLibraries) shared library records. All $($c.counts.pending+$c.counts.deepReviewed) registry payloads and referenced source files are locally available; missing paths: $($c.scope.sourceFilesMissing). One registry payload/source text mismatch (hover-card) is noted in catalog and is a formatting-only quote-style difference. 90 docs files are pinned/hashed. Live verification: 0.")
$out.Add('')
$out.Add("Deep review status: $($c.counts.deepReviewed) reviewed; $($c.counts.pending) pending. Current cursor: $($c.cursor.type) / $($c.cursor.nextItem). This library is not complete.")
foreach($r in $c.records|Where-Object sourceReviewStatus -eq 'source-reviewed'|Sort-Object type,id){
  $a=$r.analysis
  $out.Add('')
  $out.Add("## $($r.name) ($($r.type))")
  $out.Add('')
  $out.Add("- **Appearance and motion:** $($a.appearanceAndMotion)")
  $out.Add("- **Interaction and state:** $($a.interactionAndState)")
  $out.Add("- **Props, defaults and variants:** $($a.propsDefaultsVariants)")
  $out.Add("- **Dependencies:** $($a.dependencies)")
  $out.Add("- **Limits and Flozio fit:** $($a.limitationsAndFlozioFit)")
  $out.Add("- **Source evidence:** $(@($r.sourceFiles.path)-join ', '); SHA-256/bytes and exact registry payload hashes are in catalog.json.")
}
$out|Set-Content 'component-research/mvp-subha/source-reviews.md' -Encoding utf8
Write-Output "Rendered $($c.counts.deepReviewed) reviewed source records."
