$ErrorActionPreference='Stop'
$p='component-research/mvp-subha/catalog.json'
$c=Get-Content $p -Raw -Encoding UTF8|ConvertFrom-Json
$reviewed=0
foreach($dataFile in @('review-data.json','review-data-2.json','review-data-3.json','review-data-4.json','review-data-5.json','review-data-6.json','review-data-7.json','review-data-8.json','review-data-9.json','review-data-10.json','review-data-11.json','review-data-12.json','review-data-13.json','review-data-14.json','review-data-15.json','review-data-16.json','review-data-17.json','review-data-18.json','review-data-19.json','review-data-20.json','review-data-21.json','review-data-22.json','review-data-23.json','review-data-24.json','review-data-25.json','review-data-26.json','review-data-27.json','review-data-28.json','review-data-29.json','review-data-30.json','review-data-31.json','review-data-32.json','review-data-33.json','review-data-34.json','review-data-35.json','review-data-36.json','review-data-37.json','review-data-38.json','review-data-39.json','review-data-40.json','review-data-41.json','review-data-42.json')){
  $data=Get-Content "component-research/mvp-subha/$dataFile" -Raw -Encoding UTF8|ConvertFrom-Json
  foreach($row in $data){
    $item=$c.records|Where-Object id -eq $row[0]
    if(-not $item){throw "No catalog record $($row[0])"}
    $item.sourceReviewStatus='source-reviewed'
    $item|Add-Member -Force -NotePropertyName analysis -NotePropertyValue ([pscustomobject]@{
      appearanceAndMotion=$row[1];interactionAndState=$row[2];propsDefaultsVariants=$row[3]
      dependencies=$row[4];limitationsAndFlozioFit=$row[5]
      tags=@($row[0],$item.type,$row[5] -split '[^a-zA-Z0-9]+'|Where-Object{$_}|Select-Object -Unique)
    })
    $reviewed++
  }
}
$c.counts.deepReviewed=$reviewed
$c.counts.pending=$c.records.Count-$reviewed
$c.cursor=[pscustomobject]@{type='complete';nextItem=$null;nextIndex=$reviewed;lastCompleted='utils'}
$c|ConvertTo-Json -Depth 40|Set-Content $p -Encoding utf8
Write-Output "Deep source reviewed $reviewed; cursor: $($c.cursor.type)"

