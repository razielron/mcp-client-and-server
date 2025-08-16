import { experimental_createMCPClient, tool } from "ai";
import { z } from "zod";

import { fetchGuitars } from "./apis";

// TODO: PHASE 3.1 - Initialize the MCP client
// Requirements:
// 1. Create a new MCP client using experimental_createMCPClient
// 2. Configure the client with:
//    - transport type: "sse"
//    - URL: "http://localhost:8081/sse"
//    - name: "Order Service"
// 3. Store the client instance in the mcpClient variable

// TODO: PHASE 1.1 - Implement the getProducts tool
const getProducts = tool({
  description: "Get all products from the database",
  parameters: z.object({}),
  execute: async () => await fetchGuitars(),
});

const recommendGuitar = tool({
  description: "Use this tool to recommend a guitar to the user",
  parameters: z.object({
    id: z.string().describe("The id of the guitar to recommend"),
  }),
});

// TODO: PHASE 1.2 - Implement the getTools function
export default async function getTools() {
  return {
    getProducts,
    recommendGuitar,
  };
}

// TODO: PHASE 3.2 - Fetch MCP client tools
// Requirements:
// 1. Use mcpClient.tools() to fetch available tools from the MCP client
// 2. This should be done after the client is initialized and before using the tools
