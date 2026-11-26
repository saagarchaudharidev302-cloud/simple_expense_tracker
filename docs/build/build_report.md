# Build Report

## Overview
This project is a Python (Flask) application packaged via `pyproject.toml`.

This build configuration generates deployable Python packaging artifacts:
- Wheel (`.whl`)
- Source distribution (`.tar.gz`)

## Build scripts
### PowerShell (Windows)
- `scripts/build.ps1`

Responsibilities:
1. Ensure a virtual environment exists at `.venv/`
2. Install runtime dependencies (`requirements.txt`)
3. Install dev dependencies (`requirements-dev.txt`) and `build`
4. Install the package in editable mode
5. Run the test suite
6. Build artifacts into `dist/`

### Makefile (optional)
- `Makefile`

Note: `make` is not available in the current Windows shell environment, so `scripts/build.ps1` is the primary reusable build entrypoint here.

## Build commands executed
From repository root:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build.ps1
```

Underlying steps (as executed by script):
- `python -m venv .venv`
- `.venv\Scripts\python -m pip install -r requirements.txt`
- `.venv\Scripts\python -m pip install -r requirements-dev.txt`
- `.venv\Scripts\python -m pip install -e .`
- `.venv\Scripts\python -m pip install build`
- `.venv\Scripts\python -m pytest -q`
- `.venv\Scripts\python -m build -o dist`

## Test results
- `pytest -q`: **243 passed**

## Generated artifacts
Artifacts are written to `dist/`:
- `dist/simple_expense_tracker-0.1.0-py3-none-any.whl`
- `dist/simple_expense_tracker-0.1.0.tar.gz`

## Notes / Known issues
- `make` is not available in this environment (`'make' is not recognized...`). Use `scripts/build.ps1` on Windows.
