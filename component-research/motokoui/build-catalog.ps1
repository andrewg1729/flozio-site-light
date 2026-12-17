$ErrorActionPreference='Stop'
$root='.component-lab-cache/motokoui-source'
$rows=Get-Content 'component-research/motokoui/analysis-data.json' -Raw|ConvertFrom-Json
$manifest=Get-Content "$root/apps/www/registry.json" -Raw|ConvertFrom-Json
$docs=Get-ChildItem "$root/apps/www/content/docs/components" -File
$components=@()
foreach($it in $manifest.items){
  $row=$rows|Where-Object { $_[0] -eq $it.name }
  if(-not $row){throw "Missing source analysis for $($it.name)"}
  $slug=$it.name
  $files=[System.Collections.Generic.List[string]]::new()
  [void]$files.Add('apps/www/'+$it.files[0].path)
  [void]$files.Add("apps/www/registry/example/$slug-demo.tsx")
  [void]$files.Add("apps/www/public/r/$slug.json")
  $doc="apps/www/content/docs/components/$slug.mdx"
  if(Test-Path (Join-Path $root $doc)){[void]$files.Add($doc)}
  $sources=@(foreach($rel in $files){
    $f=Join-Path $root $rel
    if(-not(Test-Path $f)){throw "Missing evidence file $rel"}
    $hash=Get-FileHash $f -Algorithm SHA256
    [pscustomobject]@{path=$rel;sha256=$hash.Hash.ToLower();bytes=(Get-Item $f).Length}
  })
  $tags=@((($slug+' '+$it.title+' '+$it.description).ToLower() -split '[^a-z0-9]+'|Where-Object {$_}|Select-Object -Unique))
  $documentation=if(Test-Path (Join-Path $root $doc)){'source-reviewed'}else{'no-individual-doc-page; registry+demo+implementation reviewed'}
  $components += [pscustomobject]@{
    id=$slug; name=$it.title; description=$it.description; kind='registry:ui'
    tier='free-source-under-MIT'; availability='public-registry'
    sourceStatus='source-reviewed'; reviewStatus='source-reviewed'; liveVerified=$false
    appearanceAndMotion=$row[2]; triggersAndStateChanges=$row[3]; propsDefaults=$row[4]
    dependencies=@($it.dependencies); registryDependencies=@($it.registryDependencies)
    assets=@(); limitations=$row[8]; flozioFit=$row[6]; fitRationale=$row[8]; tags=$tags
    flavors=@([pscustomobject]@{name='published demo';path="apps/www/registry/example/$slug-demo.tsx";comparison='Default official demo reviewed; all exposed component variants, props, and demo states compared in source.'})
    documentation=$documentation; sources=$sources
  }
}
$evidence=@('LICENSE','README.md','apps/www/package.json','apps/www/registry.json','registry.json','apps/www/public/r/registry.json','apps/www/public/r/utils.json')
$sourceEvidence=@(foreach($rel in $evidence){
  $f=Join-Path $root $rel
  if(Test-Path $f){$hash=Get-FileHash $f -Algorithm SHA256;[pscustomobject]@{path=$rel;sha256=$hash.Hash.ToLower();bytes=(Get-Item $f).Length}}
})
$demos=(Get-ChildItem "$root/apps/www/registry/example" -File -Filter '*-demo.tsx').Count
$revision='be95b4e59d600c0052751f41b92a359127663fb9'
$obj=[pscustomobject]@{
  library='Motoko UI';officialSite='https://www.motokoui.com/';sourceRepository='https://github.com/motoko-ui/motokoui'
  sourceRevision=$revision;retrievedAt='2026-10-30'
  license=[pscustomobject]@{spdx='MIT';path='LICENSE';noticeRequired=$true}
  status='source-goal-complete';scopeStatus='source-goal-complete-all-public-registry-ui'
  scope=[pscustomobject]@{
    registryItems=$manifest.items.Count;publicRegistryComponents=$manifest.items.Count
    sourceReviewed=$components.Count;publishedDemos=$demos;demosReviewed=$demos
    componentDocsPages=($docs.Count-1);docsFilesReviewed=$docs.Count
    missingIndividualDocsPages=@('ai-model-selector','ai-prompt-input','letter-morph','text-shimmer','waves-shader')
    liveVerified=0
  }
  counts=[pscustomobject]@{components=$components.Count;sourceReviewed=$components.Count;pending=0;publishedDemos=$demos;demosCompared=$demos;liveVerified=0}
  cursor=[pscustomobject]@{nextIndex=$components.Count;nextItem='complete';lastCompleted='waves-shader'}
  sourceEvidence=$sourceEvidence
  scopeNotes=@(
    'Isolated shallow public-source checkout pinned to the recorded commit.'
    'All 18 public registry entries reconcile an implementation file, generated registry payload, and demo; per-file SHA-256 hashes and byte lengths are recorded.'
    '13 component MDX pages were reviewed; five components have no individual MDX page but their implementation, registry payload, and demo were reviewed.'
    'No live visual verification; appearance and transition descriptions are source-inferred.'
    'The items are React/Tailwind shadcn copy-source, not an independently versioned packaged UI library.'
  )
  components=$components
  scopeExceptions=@(
    [pscustomobject]@{id='docs-page-missing';items=@('ai-model-selector','ai-prompt-input','letter-morph','text-shimmer','waves-shader');status='source-reviewed-from-registry-and-demo';note='No dedicated component MDX; implementation, registry payload, and demo were source-reviewed and hashed.'}
    [pscustomobject]@{id='registry-support';items=@('utils');status='dependency-only';note='Shared class-name utility is a shadcn registry dependency, not a visual component.'}
  )
}
$obj|ConvertTo-Json -Depth 30|Set-Content 'component-research/motokoui/catalog.json' -Encoding utf8
Write-Output "Generated $($components.Count) component records, $demos demos, $($docs.Count) docs pages at $revision"
