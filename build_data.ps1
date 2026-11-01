$ErrorActionPreference = 'Stop'
$folder = Split-Path -Parent $MyInvocation.MyCommand.Path
$jsonPath = Join-Path $folder 'colleges.json'
$jsPath = Join-Path $folder 'college-data.js'
$data = Get-Content -LiteralPath $jsonPath -Raw -Encoding utf8 | ConvertFrom-Json
$serialized = $data | ConvertTo-Json -Depth 100 -Compress
Set-Content -LiteralPath $jsPath -Value "window.COLLEGE_DATA = $serialized;" -Encoding utf8
Write-Output "Bundled $($data.colleges.Count) college profiles into college-data.js"
