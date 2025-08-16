import express from "express";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";

import { server } from "./server-logic.js";

// Initialize Express application
const app = express();

// Store the SSE transport instance for message handling
let transport;

// TODO: PHASE 2.4 - Implement the SSE endpoint that establishes a server-sent events connection
app.get("/sse", async (req, res) => {
  transport = new SSEServerTransport("/messages", res);
  await server.connect(transport);
});

// TODO: PHASE 2.5 - Implement the message handling endpoint
app.post("/messages", async (req, res) => {
  await transport.handlePostMessage(req, res);
});

// Configure and start the server on the specified port
const port = process.env.PORT || 8081;
app.listen(port, () => {
  console.log(`MCP SSE Server is running on http://localhost:${port}/sse`);
});
