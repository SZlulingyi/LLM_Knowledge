param([ValidateSet('dev', 'build', 'preview')][string]$Mode = 'dev')
$ErrorActionPreference = 'Stop'
$portableNode = Join-Path $PSScriptRoot '.tools\node'
if (Test-Path (Join-Path $portableNode 'npm.cmd')) {
    $env:Path = "$portableNode;$env:Path"
    $npmCommand = Join-Path $portableNode 'npm.cmd'
} else {
    $npmCommand = (Get-Command npm.cmd -ErrorAction Stop).Source
}
Push-Location $PSScriptRoot
try {
    if (-not (Test-Path 'node_modules')) {
        & $npmCommand ci
        if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
    }
    & $npmCommand run "docs:$Mode"
    if ($LASTEXITCODE -ne 0) { throw "docs:$Mode failed." }
} finally { Pop-Location }
