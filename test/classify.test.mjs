import assert from "node:assert/strict"
import { test } from "node:test"

import { classifyScreen } from "../dist/index.js"

const screenshot = `
museterm/read_screen

Allow calling this tool?
> 1. Yes, allow tool call
  2. Yes, and always allow tool 'museterm/read_screen' in this conversation
  3. Yes, and always allow tool 'museterm/read_screen' (Persist to settings.json)
  4. No, deny tool call
  5. No, and always deny tool 'museterm/read_screen' in this conversation
  6. No, and always deny tool 'museterm/read_screen' (Persist to settings.json)

↑/↓ Navigate · tab Amend
`

const input = (screen) => ({
  kind: "agy",
  screen,
  bounds: { lines: 16, characters: 8192 },
  tab: { id: "fixture", targetKind: "local", environment: "local" },
})

test("detects the agy MCP tool approval menu", () => {
  assert.deepEqual(classifyScreen(input(screenshot)), {
    activity: "blocked",
    blockReason: "approval",
    confidence: "low",
  })
})

test("does not classify an unselected or ordinary log", () => {
  assert.equal(classifyScreen(input(screenshot.replace("> 1.", "1."))).activity, "unknown")
  assert.equal(classifyScreen(input("notes\n> 1. Yes, this tool is allowed\n2. No bug here")).activity, "unknown")
})

test("ignores other agent kinds", () => {
  assert.equal(classifyScreen({ ...input(screenshot), kind: "codex" }).activity, "unknown")
})
