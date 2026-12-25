https://learn-mcp-step-01.m-qasim077.workers.dev/mcp

# Step 01: Hello World notes

Route: On my own
Hours: in class 0 · at home 4 · total 4

## What I built

A remote MCP server on Cloudflare Workers, with two read-only tools:

- `greet`: returns a greeting for a name.
- `get_time`: returns the current time in a time zone (UTC by default).

## How to run, test and deploy it

Run these inside `step-01-hello-world/`, after `npm install`:

- `npm run dev`: run the Worker locally, then point the MCP Inspector at the local `/mcp` URL it prints.
- `npm run typecheck`: generate the Worker types and type-check.
- `npm test`: run the tests in the Workers runtime.
- `npm run deploy`: deploy to my Cloudflare account. This publishes the public URL above.

## Reflection

- **What I learned:** I learned Cloudflare and Workers. I already knew the other concepts.
- **What was hard and how I got past it:** Everything was easy, but I am still reading the chapter in detail.
- **What I will learn next on my own:** I will take a deeper dive into the details.

## Practice:
1 B, 2 D, 3 A, 4 C, 5 A, 6 C, 7 B, 8 D, 9 B, 10 C, 11 D, 12 C, 13 A, 14 A, 15 D
