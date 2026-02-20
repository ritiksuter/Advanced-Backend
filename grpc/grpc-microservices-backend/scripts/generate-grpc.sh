#!/usr/bin/env bash
set -euo pipefail

# Simple script to generate Node gRPC code from proto files using grpc-tools
# Requires: grpc_tools_node_protoc, grpc_tools_node_protoc_ts (optional)

PROTO_DIR="$(dirname "$0")/../proto"
OUT_DIR="$(dirname "$0")/../generated"

mkdir -p "$OUT_DIR"

for f in "$PROTO_DIR"/*.proto; do
  echo "Generating stubs from $f"
  npx grpc_tools_node_protoc \
    --js_out=import_style=commonjs,binary:"$OUT_DIR" \
    --grpc_out="$OUT_DIR" \
    --proto_path="$PROTO_DIR" "$f"
done

echo "Generated protos into $OUT_DIR"
