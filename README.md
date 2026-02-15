# notify-macos-mcp

An MCP server that posts native macOS notifications using `terminal-notifier`.

## Prerequisites

- [terminal-notifier](https://github.com/julienXX/terminal-notifier) must be installed:
  ```sh
  brew install terminal-notifier
  ```

## Setup

```sh
npm install
npm run build
```

## Usage with Claude Code

Add to your Claude Code MCP settings (`~/.claude/settings.json`):

```json
{
  "mcpServers": {
    "notify-macos": {
      "command": "node",
      "args": ["/path/to/notify_macos/dist/index.js"]
    }
  }
}
```

## Tool: `notify`

Posts a macOS notification with the following parameters:

| Parameter  | Required | Description |
|------------|----------|-------------|
| `title`    | Yes      | Notification title |
| `message`  | Yes      | Notification body text |
| `subtitle` | No       | Optional subtitle |
| `sound`    | No       | Sound name (e.g. "default", "Ping", "Glass", "Hero") |
