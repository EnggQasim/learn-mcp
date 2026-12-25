import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server.ts";

// Built once. It holds no request data; the factory runs for every request.
const handler = createMcpHandler(createServer, { route: "/mcp" });

// Wrapped in an object: a bare function export would be read as a different kind of Worker.
export default {
	fetch(request, env, ctx) {
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
