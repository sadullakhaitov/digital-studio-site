import { NextResponse } from "next/server";
import { validateContactForm, saveContactMessage, type ContactFormData } from "@/lib/contact";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, message: "Juda ko'p so'rov yuborildi. Birozdan so'ng qayta urinib ko'ring." },
      { status: 429 },
    );
  }

  let body: Partial<ContactFormData>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Noto'g'ri so'rov formati." }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields, real users never see this one.
  // Report success without persisting so the bot doesn't learn to skip it.
  if (body.company) {
    return NextResponse.json({ success: true });
  }

  const errors = validateContactForm(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ success: false, errors }, { status: 422 });
  }

  await saveContactMessage({
    name: body.name!.trim(),
    contact: body.contact!.trim(),
    projectType: body.projectType!,
    budget: (body.budget ?? "").trim(),
    message: body.message!.trim(),
    company: "",
  });

  return NextResponse.json({ success: true });
}
