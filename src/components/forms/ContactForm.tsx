"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  validateContactForm,
  projectTypeOptions,
  type ContactFormData,
  type ContactFormErrors,
} from "@/lib/contact";

const initialData: ContactFormData = {
  name: "",
  contact: "",
  projectType: "",
  budget: "",
  message: "",
  company: "",
};

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none";

export function ContactForm() {
  const [data, setData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  function update<K extends keyof ContactFormData>(key: K, value: ContactFormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateContactForm(data);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({ success: false }));

      if (!response.ok || !result.success) {
        setStatus("error");
        setServerError(
          typeof result.message === "string"
            ? result.message
            : "Xatolik yuz berdi. Birozdan so'ng qayta urinib ko'ring.",
        );
        return;
      }

      setStatus("success");
      setData(initialData);
    } catch {
      setStatus("error");
      setServerError("Internet aloqasi bilan bog'liq muammo. Birozdan so'ng qayta urinib ko'ring.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-surface p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-semibold text-foreground">So&apos;rovingiz qabul qilindi</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Tez orada siz bilan bog&apos;lanaman. Rahmat!
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setStatus("idle")}>
          Yana xabar yuborish
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Kompaniya</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={data.company}
          onChange={(event) => update("company", event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground">
          Ismingiz
        </label>
        <input
          id="name"
          type="text"
          className={cn(inputClasses, "mt-2")}
          value={data.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-1.5 text-sm text-red-400">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact" className="block text-sm font-medium text-foreground">
          Telefon yoki Telegram
        </label>
        <input
          id="contact"
          type="text"
          placeholder="+998 90 123 45 67 yoki @username"
          className={cn(inputClasses, "mt-2")}
          value={data.contact}
          onChange={(event) => update("contact", event.target.value)}
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? "contact-error" : undefined}
        />
        {errors.contact ? (
          <p id="contact-error" className="mt-1.5 text-sm text-red-400">
            {errors.contact}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="projectType" className="block text-sm font-medium text-foreground">
          Loyiha turi
        </label>
        <select
          id="projectType"
          className={cn(inputClasses, "mt-2")}
          value={data.projectType}
          onChange={(event) => update("projectType", event.target.value as ContactFormData["projectType"])}
          aria-invalid={!!errors.projectType}
          aria-describedby={errors.projectType ? "projectType-error" : undefined}
        >
          <option value="">Tanlang</option>
          {projectTypeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.projectType ? (
          <p id="projectType-error" className="mt-1.5 text-sm text-red-400">
            {errors.projectType}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-medium text-foreground">
          Byudjet <span className="text-muted">(ixtiyoriy)</span>
        </label>
        <input
          id="budget"
          type="text"
          placeholder="Masalan: 2 000 000 – 5 000 000 so'm"
          className={cn(inputClasses, "mt-2")}
          value={data.budget}
          onChange={(event) => update("budget", event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground">
          Loyiha haqida
        </label>
        <textarea
          id="message"
          rows={5}
          className={cn(inputClasses, "mt-2 resize-none")}
          value={data.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      {status === "error" && serverError ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-400/5 p-4 text-sm text-red-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {serverError}
        </div>
      ) : null}

      <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Yuborilmoqda...
          </>
        ) : (
          "So'rov yuborish"
        )}
      </Button>
    </form>
  );
}
