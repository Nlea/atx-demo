import { Hono } from "hono";
import httpHandler from "./mcp";



const app = new Hono();

app.all("/mcp", async (c) => {
  const response = await httpHandler(c.req.raw);
  return response;
});

app.get("/", (c) => {
  return c.text("MCP Server - Connect to /mcp");
});

export default app;
