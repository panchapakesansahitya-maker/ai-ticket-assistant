import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null

export function getClaudeClient(): Anthropic {
    client ??= new Anthropic({maxRetries:2, timeout:20_000});
    return client
}

export const MODEL = process.env.CLAUDE_MODEL ?? "claude-haiku-5-5";