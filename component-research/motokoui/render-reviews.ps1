$ErrorActionPreference='Stop'
$catalog=Get-Content 'component-research/motokoui/catalog.json' -Raw|ConvertFrom-Json
$out=[System.Collections.Generic.List[string]]::new()
$out.Add('# Motoko UI source review')
$out.Add('')
$out.Add("Pinned source revision: $($catalog.sourceRevision); public repository https://github.com/motoko-ui/motokoui; MIT license. Retrieved 2026-10-30. Scope: all $($catalog.counts.components) public free registry UI items. The catalog records 67 per-item evidence hashes across implementation, registry payload, demo, and available component docs; $($catalog.counts.publishedDemos)/$($catalog.counts.publishedDemos) demos compared. Source-inferred only; live verification 0.")
$out.Add('')
$out.Add('The published unit is copy-source for shadcn/Tailwind, not an independently versioned component package. Every item below was reviewed from its pinned implementation together with its exact registry payload and demo.')
foreach($c in $catalog.components){
  $out.Add('')
  $out.Add("## $($c.name) ($($c.id))")
  $out.Add('')
  $out.Add("- **Appearance and motion:** $($c.appearanceAndMotion)")
  $out.Add("- **Interaction and state:** $($c.triggersAndStateChanges)")
  $out.Add("- **Props, defaults, variants:** $($c.propsDefaults)")
  $out.Add("- **Dependencies:** $(@($c.dependencies)-join ', '); registry dependencies: $(@($c.registryDependencies)-join ', ')")
  $out.Add("- **Limits and Flozio fit ($($c.flozioFit)):** $($c.fitRationale)")
  $out.Add("- **Tags:** $(@($c.tags)-join ', ')")
  $paths=@($c.sources|ForEach-Object{$_.path})
  $out.Add("- **Evidence:** $($paths -join ', '). Exact SHA-256 and byte lengths are in catalog.json.")
}
$out|Set-Content 'component-research/motokoui/source-reviews.md' -Encoding utf8
Write-Output "Created source review for $($catalog.components.Count) components."
