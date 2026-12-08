# Starts PostgreSQL and the Workflow Engine API for local development.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/start-backend.ps1 [-Backend <path to workflow-engine>]
# These passwords are only for the local database, which other computers cannot reach.
param([string]$Backend = (Join-Path $PSScriptRoot "..\..\workflow-engine"))

$env:POSTGRES_PASSWORD = "local-development"
$env:POSTGRES_PORT = "5433"
docker compose -f (Join-Path $Backend "docker-compose.yml") up -d --wait
if ($LASTEXITCODE -ne 0) { Write-Host "PostgreSQL did not start. Open Docker Desktop and try again."; exit 1 }

$env:ConnectionStrings__WorkflowDatabase = "Host=127.0.0.1;Port=5433;Database=workflow_engine;Username=workflow_engine;Password=local-development"
$env:Accounts__0__Username = "editor"; $env:Accounts__0__Password = "Editor-2026!"; $env:Accounts__0__Role = "Editor"
$env:Accounts__1__Username = "reader"; $env:Accounts__1__Password = "Reader-2026!"; $env:Accounts__1__Role = "Reader"
$env:IntegrationKey = "local-integration-key"
$env:ASPNETCORE_URLS = "http://localhost:5080"

# Prefer the SDK installed for the current user.
$dotnet = Join-Path $env:LOCALAPPDATA "Microsoft\dotnet\dotnet.exe"
if (Test-Path $dotnet) { $env:DOTNET_ROOT = Split-Path $dotnet } else { $dotnet = "dotnet" }
Push-Location $Backend
try { & $dotnet run --project src/WorkflowEngine.Api } finally { Pop-Location }
