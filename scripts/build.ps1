Param(
  [string]$Python = "python",
  [string]$Venv = ".venv"
)

$ErrorActionPreference = "Stop"

$venvPy = Join-Path $Venv "Scripts\python.exe"

if (-not (Test-Path $venvPy)) {
  & $Python -m venv $Venv
}

& $venvPy -m pip install -r requirements.txt
& $venvPy -m pip install -r requirements-dev.txt
& $venvPy -m pip install -e .
& $venvPy -m pip install build

& $venvPy -m pytest -q
& $venvPy -m build -o dist

Write-Host "Artifacts written to: dist/"
Get-ChildItem dist
