import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod";

// Called for every request, so no two callers ever share a server.
export function createServer(): McpServer {
	const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });

	server.registerTool(
		"greet",
		{
			title: "Greet someone",
			description:
				"Return a friendly greeting for a person. Use when the user asks to greet or say hello to someone by name.",
			inputSchema: z.object({
				name: z.string().trim().min(1).max(100).describe("Name of the person to greet"),
			}),
			outputSchema: z.object({ greeting: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		({ name }) => {
			const greeting = `Hello, ${name}! Welcome to Stockroom.`;
			return {
				content: [{ type: "text", text: greeting }],
				structuredContent: { greeting },
			};
		},
	);

	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description:
				"Return the current date and time. Use when the user asks what time or date it is, here or in a particular city or time zone.",
			inputSchema: z.object({
				timezone: z
					.string()
					.max(64)
					.optional()
					.describe('IANA time zone such as "Asia/Karachi". Defaults to UTC.'),
			}),
			outputSchema: z.object({ timezone: z.string(), time: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		({ timezone = "UTC" }) => {
			let time: string;
			try {
				time = new Intl.DateTimeFormat("en-GB", {
					timeZone: timezone,
					dateStyle: "full",
					timeStyle: "long",
				}).format(new Date());
			} catch {
				// A readable error lets the model correct the zone and try again.
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `Unknown time zone "${timezone}". Use an IANA name such as "Asia/Karachi" or "Europe/London".`,
						},
					],
				};
			}
			return {
				content: [{ type: "text", text: `${time} (${timezone})` }],
				structuredContent: { timezone, time },
			};
		},
	);

	return server;
}
