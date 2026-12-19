import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";

import { buildIntakePrompt } from "../../../lib/ai/intake-prompt";

import {
  intakeRequestSchema,
  intakeOutputSchema,
  INTAKE_FIELDS,
} from "../../../lib/validation/intake";

const MODEL = "gemini-3.5-flash-lite";

const responseSchema = {
  type: "object",
  properties: {
    workloads: {
      type: "array",
      minItems: 1,
      maxItems: 5,
      items: {
        type: "object",
        properties: {
          name: { type: ["string", "null"] },
          modelId: { type: ["string", "null"] },
          monthlyRequests: { type: ["integer", "null"] },
          inputTokens: { type: ["integer", "null"] },
          outputTokens: { type: ["integer", "null"] },
          taskType: { type: ["string", "null"] },
          qualityRequirement: { type: ["string", "null"] },
          repeatedPrefixShare: {
            type: ["number", "null"],
          },
          batchEligibleShare: {
            type: ["number", "null"],
          },
          inferredFields: {
            type: "array",
            items: {
              type: "string",
              enum: [...INTAKE_FIELDS],
            },
          },
        },
        required: [
          ...INTAKE_FIELDS,
          "inferredFields",
        ],
      },
    },
  },
  required: ["workloads"],
};

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: message, manualFallback: true },
    { status }
  );
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();

  if (!reader) {
    throw new Error("Missing body");
  }

  const decoder = new TextDecoder();
  let body = "";
  let size = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      size += value.byteLength;

      if (size > 12000) {
        await reader.cancel();
        throw new Error("Request too large");
      }

      body += decoder.decode(value, { stream: true });
    }

    body += decoder.decode();

    return JSON.parse(body);
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  try {
    let body: unknown;

    try {
      body = await readBody(request);
    } catch {
      return errorResponse("Invalid request body.", 400);
    }

    const validated = intakeRequestSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(
        "Enter a valid description between 10 and 2000 characters.",
        400
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SECRET_KEY;
    const hashSecret = process.env.IP_HASH_SECRET;

    const budget = Number(
      process.env.AI_DAILY_BUDGET_USD
    );

    if (
      !apiKey ||
      !supabaseUrl ||
      !supabaseKey ||
      !hashSecret ||
      hashSecret.length < 32 ||
      process.env.GEMINI_MODEL !== MODEL ||
      !Number.isFinite(budget) ||
      budget < 0.5 ||
      budget > 5
    ) {
      return errorResponse(
        "AI service is unavailable. Please use manual input.",
        503
      );
    }

    const forwardedIP =
      request.headers.get("x-forwarded-for")?.trim();

    const ip =
      process.env.VERCEL === "1" &&
      forwardedIP &&
      isIP(forwardedIP)
        ? forwardedIP
        : "shared-development-client";

    const ipHash = createHmac("sha256", hashSecret)
      .update(ip)
      .digest("hex");

    const supabase = createClient(
      supabaseUrl,
      supabaseKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const { data: reservation, error } =
      await supabase.rpc("reserve_ai_request", {
        p_ip_hash: ipHash,
        p_daily_limit_micros: Math.floor(
          budget * 1000000
        ),
      });

    if (error) {
      return errorResponse(
        "AI security check failed. Please use manual input.",
        503
      );
    }

    if (reservation === "rate_limited") {
      return errorResponse(
        "Too many requests. Try again in a minute.",
        429
      );
    }

    if (reservation === "daily_limit_reached") {
      return errorResponse(
        "Daily AI limit reached. Manual input is still available.",
        429
      );
    }

    if (reservation !== "allowed") {
      return errorResponse(
        "AI request could not be authorized.",
        503
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: buildIntakePrompt() }],
          },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: validated.data.description,
                },
              ],
            },
          ],
          generationConfig: {
            candidateCount: 1,
            maxOutputTokens: 2048,
            responseMimeType: "application/json",
            responseJsonSchema: responseSchema,
          },
        }),
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(25000),
      }
    );

    if (!response.ok) {
      return errorResponse(
        "Gemini is temporarily unavailable. Please use manual input.",
        502
      );
    }

    const result = await response.json();

    const candidate = result.candidates?.[0];

    if (candidate?.finishReason !== "STOP") {
      return errorResponse(
        "AI response was incomplete. Please use manual input.",
        502
      );
    }

    const rawText = candidate.content?.parts
      ?.filter(
        (part: { text?: string; thought?: boolean }) =>
          !part.thought && typeof part.text === "string"
      )
      .map((part: { text?: string }) => part.text)
      .join("");

    if (!rawText) {
      return errorResponse(
        "AI could not extract workload details.",
        502
      );
    }

    const extracted = intakeOutputSchema.safeParse(
      JSON.parse(rawText)
    );

    if (!extracted.success) {
      return errorResponse(
        "AI returned invalid workload information.",
        502
      );
    }

    return NextResponse.json(extracted.data);
  } catch {
    return errorResponse(
      "AI extraction failed. Please use manual input.",
      503
    );
  }
}