import { z } from "zod";
import pool from "../db";
import { getClaudeClient, MODEL } from "./claude";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod.mjs";

export const TriageSchema = z.object({
  category: z.enum([
    "refund",
    "cancellation",
    "booking_change",
    "payment",
    "technical",
    "account",
    "other",
  ]),
});

export type Triage = z.infer<typeof TriageSchema>;

const System = `You triage customer support tickets for a travel booking company.
Read the ticket and choose the single best category.`;

export async function triageTicket(
  title: string,
  description: string,
): Promise<Triage> {
  const res = await getClaudeClient().messages.parse({
    model: MODEL,
    max_tokens: 300,
    system: System,
    messages: [
      {
        role: "user",
        content: `
            <ticket>\n<title>${title}</title><description>${description}\n</description>
            </ticket>
            `,
      },
    ],
    output_config: { format: zodOutputFormat(TriageSchema) },
  });
  if (!res.parsed_output) throw new Error("Claude returned no triage");
  return res.parsed_output;
}
