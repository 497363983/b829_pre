#!/bin/bash
NAMESPACE="${1:-codebase_b829_app}"
docker build -t "$NAMESPACE" .