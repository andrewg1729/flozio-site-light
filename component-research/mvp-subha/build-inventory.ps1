$ErrorActionPreference='Stop'
$root='.component-lab-cache/mvp-subha-source'
$payloads=Get-ChildItem "$root/public/r" -File -Filter '*.json'
$records=@()
$missing=@()
$mismatch=@()
foreach($pf in $payloads){
  $j=Get-Content $pf.FullName -Raw -Encoding UTF8|ConvertFrom-Json
  $sourceFiles=@()
  foreach($entry in @($j.files)){
    $rel=$entry.path.TrimStart('/') -replace '^\./',''
    $full=Join-Path $root $rel
    if(-not(Test-Path $full)){$missing+="$($j.name):$rel";continue}
    $hash=Get-FileHash $full -Algorithm SHA256
    $exact=$null
    if($null -ne $entry.content){
      $disk=[IO.File]::ReadAllText((Resolve-Path $full))
      $remote=$entry.content.Replace(([string][char]13+[string][char]10),[string][char]10)
      $local=$disk.Replace(([string][char]13+[string][char]10),[string][char]10)
      $exact=$remote -ceq $local
      if(-not $exact){$mismatch+="$($j.name):$rel"}
    }
    $sourceFiles+=,[pscustomobject]@{path=$rel;sha256=$hash.Hash.ToLower();bytes=(Get-Item $full).Length;registryContentPresent=($null -ne $entry.content);registryContentMatchesSource=$exact}
  }
  $payloadHash=Get-FileHash $pf.FullName -Algorithm SHA256
  $records+=,[pscustomobject]@{
    id=$j.name;name=$j.name;type=$j.type;description=$j.description
    dependencies=@($j.dependencies);registryDependencies=@($j.registryDependencies);categories=@($j.categories)
    fileCount=@($sourceFiles).Count;sourceFiles=$sourceFiles
    sourceReviewStatus='pending';liveVerified=$false
    sourcePayload=[pscustomobject]@{path="public/r/$($pf.Name)";sha256=$payloadHash.Hash.ToLower();bytes=(Get-Item $pf.FullName).Length}
  }
}
$records=@($records|Sort-Object type,id)
$globalFiles=@('LICENSE','README.md','package.json','components.json','source.config.ts','registry/index.ts','registry/registry-ui.ts','registry/registry-blocks.ts','registry/registry-hooks.ts','registry/registry-lib.ts','registry/schema.ts')
$globalEvidence=@(foreach($rel in $globalFiles){$full=Join-Path $root $rel;if(Test-Path $full){$h=Get-FileHash $full -Algorithm SHA256;[pscustomobject]@{path=$rel;sha256=$h.Hash.ToLower();bytes=(Get-Item $full).Length}}})
$docs=Get-ChildItem "$root/content/docs" -Recurse -File
$docsEvidence=@(foreach($f in $docs){$rel=$f.FullName.Substring((Resolve-Path $root).Path.Length+1).Replace('\','/');$h=Get-FileHash $f.FullName -Algorithm SHA256;[pscustomobject]@{path=$rel;sha256=$h.Hash.ToLower();bytes=$f.Length}})
$counts=@($records|Group-Object type|ForEach-Object{[pscustomobject]@{type=$_.Name;count=$_.Count}})
$rev='fad3e1a7b29591c20878b9b99650b8aeec967ad4'
$catalog=[pscustomobject]@{
  library='MVP Subha Blocks';officialSite='https://blocks.mvp-subha.me/';sourceRepository='https://github.com/subhadeeproy3902/mvpblocks';sourceRevision=$rev;retrievedAt='2026-10-30'
  license=[pscustomobject]@{spdx='BSD-3-Clause';path='LICENSE';copyright='Subhadeep Roy, 2025';noticeRequired=$true;endorsementRestriction=$true}
  status='source-retrieved-review-in-progress';scopeStatus='inventory-reconciled-deep-review-pending'
  scope=[pscustomobject]@{publicRegistryPayloads=$records.Count;sourceFileReferences=(($records|ForEach-Object{$_.sourceFiles.Count}|Measure-Object -Sum).Sum);uniqueSourcePaths=(($records|ForEach-Object{$_.sourceFiles.path}|Sort-Object -Unique).Count);sourceFilesMissing=$missing.Count;payloadSourceMismatches=$mismatch.Count;documentationFiles=$docs.Count;liveVerified=0;itemTypes=$counts}
  counts=[pscustomobject]@{registryUi=($records|Where-Object{$_.type -eq 'registry:ui'}).Count;registryBlocks=($records|Where-Object{$_.type -eq 'registry:block'}).Count;registryHooks=($records|Where-Object{$_.type -eq 'registry:hook'}).Count;registryLibraries=($records|Where-Object{$_.type -eq 'registry:lib'}).Count;deepReviewed=0;pending=$records.Count;liveVerified=0}
  cursor=[pscustomobject]@{type='registry:ui';nextItem='accordion';nextIndex=0;lastCompleted=$null}
  globalEvidence=$globalEvidence;documentationEvidence=$docsEvidence
  sourceExceptions=@(foreach($e in $mismatch){[pscustomobject]@{id='registry-source-content-diff';item=$e;status='pending-review'}})
  sourceAccess=@{allRegistryPayloadsRetrieved=$true;allReferencedSourcePathsExist=($missing.Count -eq 0);missingSourcePaths=$missing}
  notes=@('Source checkout is isolated and pinned to the recorded revision.','Registry inventory includes UI components, page/block records, hooks and utility library; block records are cataloged separately from primitives.','Generated public/r payloads embed the source text. One payload differs from its corresponding checked-out file and is held for review; all source paths exist.','90 documentation files are hashed. A doc file count does not equal independently documented components.','Source review and live verification are pending; this inventory is not a completion claim.')
  records=$records
}
$catalog|ConvertTo-Json -Depth 40|Set-Content 'component-research/mvp-subha/catalog.json' -Encoding utf8
Write-Output "Captured $($records.Count) registry records; missing source files: $($missing.Count); payload/source mismatches: $($mismatch.Count); commit $rev"
