$projectPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$drive = 'Z:'

try {
  subst $drive /D 2>$null | Out-Null
} catch {
}

subst $drive $projectPath | Out-Null
Set-Location "$drive\"

$vitePath = Join-Path "$drive\" 'node_modules\vite\bin\vite.js'

if (-not (Test-Path $vitePath)) {
  Write-Error "Vite is not installed. Run pnpm install or npm install first."
  exit 1
}

node $vitePath build --base=./
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}

node $vitePath preview --host 0.0.0.0 --port 5173
