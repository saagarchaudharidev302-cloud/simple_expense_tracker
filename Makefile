.PHONY: venv install install-dev test lint build clean

PY ?= python
VENV ?= .venv
VENV_PY := $(VENV)/Scripts/python

venv:
	$(PY) -m venv $(VENV)

install: venv
	$(VENV_PY) -m pip install -r requirements.txt
	$(VENV_PY) -m pip install -e .

install-dev: install
	$(VENV_PY) -m pip install -r requirements-dev.txt
	$(VENV_PY) -m pip install build

test: install-dev
	$(VENV_PY) -m pytest -q

build: install-dev
	$(VENV_PY) -m build -o dist

clean:
	$(PY) -c "import shutil; shutil.rmtree('build', ignore_errors=True); shutil.rmtree('dist', ignore_errors=True)"
