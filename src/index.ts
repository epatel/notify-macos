#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { execFile } from "node:child_process";
import { z } from "zod";

function notify(
  title: string,
  message: string,
  subtitle?: string,
  sound?: string,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const args = ["-title", title, "-message", message];
    if (subtitle) {
      args.push("-subtitle", subtitle);
    }
    args.push("-sound", sound ?? "default");

    execFile("terminal-notifier", args, (error) => {
      if (error) {
        reject(new Error(`Failed to send notification: ${error.message}`));
      } else {
        resolve();
      }
    });
  });
}

const server = new McpServer({
  name: "notify-macos",
  version: "1.0.0",
});

server.tool(
  "notify",
  "Post a macOS notification",
  {
    title: z.string().describe("Notification title"),
    message: z.string().describe("Notification body text"),
    subtitle: z.string().optional().describe("Optional subtitle"),
    sound: z
      .string()
      .optional()
      .describe(
        'Optional sound name (e.g. "default", "Basso", "Blow", "Bottle", "Frog", "Funk", "Glass", "Hero", "Morse", "Ping", "Pop", "Purr", "Sosumi", "Submarine", "Tink")',
      ),
  },
  async ({ title, message, subtitle, sound }) => {
    await notify(title, message, subtitle, sound);
    return {
      content: [
        {
          type: "text" as const,
          text: `Notification sent: "${title}"`,
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
