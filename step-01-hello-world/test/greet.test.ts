import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const PROTOCOL = "2026-07-28";

type ToolReply = { result: { structuredContent: { greeting: string } } };

// One self-describing tools/call, as the 2026-07-28 spec sends it (no handshake, no session).
async function greet(name: string, id: number): Promise<string> {
	const response = await exports.default.fetch("https://example.com/mcp", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json, text/event-stream",
			"MCP-Protocol-Version": PROTOCOL,
			"Mcp-Method": "tools/call",
			"Mcp-Name": "greet",
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: {
				name: "greet",
				arguments: { name },
				_meta: {
					"io.modelcontextprotocol/protocolVersion": PROTOCOL,
					"io.modelcontextprotocol/clientInfo": { name: "test", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});
	expect(response.status).toBe(200);
	const text = await response.text();
	// The reply is plain JSON or a one-message event stream.
	const json = text.startsWith("{") ? text : text.split("\n").find((l) => l.startsWith("data: "))!.slice(6);
	return (JSON.parse(json) as ToolReply).result.structuredContent.greeting;
}

// The older 2025 style, which the same /mcp address also answers.
async function legacyGreet(name: string, id: number): Promise<string> {
	const response = await exports.default.fetch("https://example.com/mcp", {
		method: "POST",
		headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
		body: JSON.stringify({ jsonrpc: "2.0", id, method: "tools/call", params: { name: "greet", arguments: { name } } }),
	});
	expect(response.status).toBe(200);
	return response.text();
}

describe("greet", () => {
	it("gives each of 20 concurrent callers their own name", async () => {
		const names = Array.from({ length: 20 }, (_, i) => `Person-${i}`);
		const greetings = await Promise.all(names.map((name, i) => greet(name, i)));
		expect(greetings).toEqual(names.map((name) => `Hello, ${name}! Welcome to Stockroom.`));
	});

	// A server shared between requests fails here, so this guards the factory.
	it("does the same for 2025-style callers", async () => {
		const names = Array.from({ length: 20 }, (_, i) => `Person-${i}`);
		const replies = await Promise.all(names.map((name, i) => legacyGreet(name, i)));
		replies.forEach((reply, i) => expect(reply).toContain(`Hello, ${names[i]}!`));
	});
});

type TimeReply = {
	result: { isError?: boolean; content: { text: string }[]; structuredContent?: { timezone: string } };
};

async function getTime(args: { timezone?: string }): Promise<TimeReply["result"]> {
	const response = await exports.default.fetch("https://example.com/mcp", {
		method: "POST",
		headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
		body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "get_time", arguments: args } }),
	});
	expect(response.status).toBe(200);
	const text = await response.text();
	const json = text.startsWith("{") ? text : text.split("\n").find((l) => l.startsWith("data: "))!.slice(6);
	return (JSON.parse(json) as TimeReply).result;
}

describe("get_time", () => {
	it("defaults to UTC", async () => {
		const result = await getTime({});
		expect(result.structuredContent?.timezone).toBe("UTC");
	});

	it("explains an unknown time zone so the model can retry", async () => {
		const result = await getTime({ timezone: "Mars/Olympus" });
		expect(result.isError).toBe(true);
		expect(result.content[0]?.text).toContain('Unknown time zone "Mars/Olympus"');
	});
});
