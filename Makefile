export SOURCE_DATE_EPOCH = 1767225600
export FORCE_SOURCE_DATE = 1
SHELL := /bin/bash
.PHONY: all check update
all: check
check:
	nix develop .\#manuscript --command python3 verification/build.py
update:
	nix develop .\#manuscript --command python3 verification/build.py --update
