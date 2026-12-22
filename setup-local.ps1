# Client portal: local setup and test (Windows PowerShell)
# Usage, from the project folder:
#   .\setup-local.ps1            start the dev server (live reload)
#   .\setup-local.ps1 -Docker    build and run the production Docker image
# Add -Client <slug> to open another client, for example: .\setup-local.ps1 -Client ojophilip
param([switch]$Docker, [string]$Client = 'sasa')
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

if ($Docker) {
    if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
        Write-Host 'Docker is not installed. Install Docker Desktop first.' -ForegroundColor Red; exit 1
    }
    Write-Host 'Building image client-portal...' -ForegroundColor Cyan
    docker build -t client-portal .
    if ($LASTEXITCODE -ne 0) { exit 1 }
    docker rm -f client-portal 2>$null | Out-Null
    docker run -d --name client-portal -p 8080:80 client-portal | Out-Null
    Write-Host "Running. Open http://localhost:8080/$Client" -ForegroundColor Green
    Write-Host 'Stop it with: docker rm -f client-portal'
    Start-Process "http://localhost:8080/$Client"
    exit 0
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host 'Node.js is not installed. Install Node 20 LTS from nodejs.org.' -ForegroundColor Red; exit 1
}
$major = [int]((node -v).TrimStart('v').Split('.')[0])
if ($major -lt 18) {
    Write-Host "Node $(node -v) is too old. Install Node 20 LTS." -ForegroundColor Red; exit 1
}

Write-Host 'Installing packages...' -ForegroundColor Cyan
npm ci
if ($LASTEXITCODE -ne 0) { exit 1 }

Write-Host "Starting dev server. Open http://localhost:5173/$Client" -ForegroundColor Green
Start-Process "http://localhost:5173/$Client"
npm run dev
