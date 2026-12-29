import "dotenv/config";
import { getClaudeClient, MODEL } from "../ai/claude";

async function test() {
    const msg = await getClaudeClient().messages.create({
        model: MODEL,
        max_tokens: 5,
        system: "You are a support lead at a travel booking company. Answer in one sentence.",
        messages: [{role: "user", content: "What is the most common reason customers contact support?"}]
    })

    const first = msg.content[0]
    console.log("text", first.type === "text" ? first.text : first);
    console.log("stop reason", msg.stop_reason, msg.usage);
}

test()