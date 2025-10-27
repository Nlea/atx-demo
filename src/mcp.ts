import { McpServer, StreamableHttpTransport } from "mcp-lite";
import z from "zod";
import {env} from "cloudflare:workers"

const mcp = new McpServer({
    name: `starter-mcp-lite-server`,
    version: "1.0.0",
    schemaAdapter: (schema) => z.toJSONSchema(schema as z.ZodType),
  });
  
  mcp.tool("sum", {
    description: "Adds two numbers together",
    inputSchema: z.object({
      a: z.number(),
      b: z.number(),
    }),
    handler: (args) => ({
      content: [{ type: "text", text: String(args.a + args.b) }],
    }),
  });

  mcp.tool("store-note",{
    description: "Store a note in the KV",
    inputSchema: z.object({
      note: z.string(),
    }),
    handler: async (args) => {
        await env.MY_KV_NAMESPACE.put(args.note, args.note);
      return {
        content: [{ type: "text", text: "Note stored successfully" }],
      };
    },
  });
  
  const transport = new StreamableHttpTransport();
  const httpHandler = transport.bind(mcp);

  export default httpHandler;