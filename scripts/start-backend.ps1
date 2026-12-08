# Starts PostgreSQL, the simulator and the Workflow Engine API for local development.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/start-backend.ps1 [-Backend <path to workflow-engine>]
param([string]$Backend = (Join-Path $PSScriptRoot "..\..\workflow-engine"))
& (Join-Path $Backend "scripts\start-dev.ps1")
