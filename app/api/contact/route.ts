import { NextResponse } from "next/server";
import { getContent } from "@/lib/content";
import { submissions } from "@/lib/submissions";
import { contactSchema } from "@/lib/validation";
import type { FormApiResponse } from "@/lib/types";

/** Accepts a contact message. The response never includes the visitor's details. */
export async function POST(request: Request) {
  const { forms } = getContent();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: forms.errors.badRequest } satisfies FormApiResponse, { status: 400 });
  }

  const parsed = contactSchema(forms.errors).safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, message: forms.errors.badRequest, errors } satisfies FormApiResponse,
      { status: 400 },
    );
  }

  // A filled honeypot is a bot. Pretend it worked and store nothing.
  if (parsed.data.website?.trim()) {
    return NextResponse.json({ ok: true } satisfies FormApiResponse);
  }

  await submissions.saveContact({
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email || undefined,
    message: parsed.data.message,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true } satisfies FormApiResponse);
}
