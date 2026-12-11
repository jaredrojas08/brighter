#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";

serveStdio(
  () =>
    new McpServer(
      { name: "brighter", version: "0.0.0" },
      { capabilities: { tools: {} } },
    ),
);
