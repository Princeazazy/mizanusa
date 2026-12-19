import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export const INDUSTRIES = [
  "Auto sales & service",
  "Construction & trades",
  "Professional services",
  "Restaurant & food service",
  "Retail & e-commerce",
  "Real estate",
  "Healthcare practice",
  "Transportation & logistics",
  "Other",
] as const;

export const SITUATIONS = [
  "Books have never been set up",
  "Behind by a few months",
  "Behind by a year or more",
  "Current, but need a second set of eyes",
  "Switching from another bookkeeper",
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120, "Name is too long"),
  businessName: z.string().trim().max(160, "Business name is too long"),
  industry: z.string().trim().min(1, "Please choose an industry").max(80),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .email("Enter a valid email address")
    .max(255),
  phone: z.string().trim().max(40, "Phone number is too long"),
  situation: z.string().trim().max(120),
  message: z.string().trim().max(4000, "Please keep this under 4,000 characters"),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const EMPTY = {
  name: "",
  businessName: "",
  industry: "",
  email: "",
  phone: "",
  situation: "",
  message: "",
};

/**
 * Public lead capture. Submits through the `quote-submit` edge function, which
 * is the only write path into quote_requests (the table has no anonymous grant).
 * That function re-validates every field, enforces a per-visitor hourly throttle,
 * and rejects the hidden honeypot field below.
 */
export const QuoteForm = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  /** Bot trap — real users can't see or focus this input. */
  const honeypotRef = useRef<HTMLInputElement>(null);
  const mountedAt = useRef(Date.now());

  const set = (key: keyof typeof EMPTY) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setErrors(
        Object.fromEntries(
          Object.entries(flat).map(([k, v]) => [k, v?.[0]]),
        ) as FieldErrors,
      );
      return;
    }

    setSubmitting(true);
    const d = parsed.data;

    let ok = false;
    let serverMessage: string | undefined;
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/quote-submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: d.name,
            business_name: d.businessName || null,
            industry: d.industry,
            email: d.email,
            phone: d.phone || null,
            situation: d.situation || null,
            message: d.message || null,
            company_website: honeypotRef.current?.value ?? "",
            elapsed_ms: Date.now() - mountedAt.current,
          }),
        },
      );
      const payload = await response.json().catch(() => ({}));
      ok = response.ok && payload?.success === true;
      if (!ok) serverMessage = typeof payload?.error === "string" ? payload.error : undefined;
    } catch {
      serverMessage = undefined;
    }
    setSubmitting(false);

    if (!ok) {
      toast({
        variant: "destructive",
        title: "We couldn’t send that",
        description:
          serverMessage ?? "Something went wrong submitting your request. Please try again.",
      });
      return;
    }

    setValues(EMPTY);
    setDone(true);
  };

  if (done) {
    return (
      <div className="surface-panel p-8 sm:p-10">
        <span className="eyebrow">
          <CheckCircle2 className="h-4 w-4 t-green" aria-hidden="true" />
          Sent
        </span>
        <h3 className="headline-editorial mt-5 text-[28px] sm:text-[34px]">
          Request received
        </h3>
        <p className="mt-4 max-w-[50ch] text-[17px] leading-relaxed text-muted-foreground">
          Thank you for getting in touch. We’ll review your request and contact you
          about the next steps and your monthly quote.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="outline" className="btn-paper" onClick={() => setDone(false)}>
            Send another request
          </Button>
          <Button className="btn-ink" onClick={() => navigate("/services")}>
            See what’s included
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="surface-panel p-6 sm:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <span className="eyebrow">Quote request</span>
        <span className="font-mono text-[12px] t-quiet">* Required</span>
      </div>
      <div className="rule-gold mb-8" />
      {/* Honeypot: hidden from users and assistive tech, irresistible to bots. */}
      <div
        aria-hidden="true"
        className="pointer-events-none"
        style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
      >
        <label htmlFor="company_website">Company website</label>
        <input
          ref={honeypotRef}
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="q-name" label="Your name" error={errors.name} required>
          <Input
            id="q-name"
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            placeholder="Your full name"
            autoComplete="name"
            maxLength={120}
            aria-invalid={!!errors.name}
          />
        </Field>

        <Field id="q-business" label="Business name" error={errors.businessName}>
          <Input
            id="q-business"
            value={values.businessName}
            onChange={(e) => set("businessName")(e.target.value)}
            placeholder="Your business name"
            autoComplete="organization"
            maxLength={160}
          />
        </Field>

        <Field id="q-email" label="Email" error={errors.email} required>
          <Input
            id="q-email"
            type="email"
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            maxLength={255}
            aria-invalid={!!errors.email}
          />
        </Field>

        <Field id="q-phone" label="Phone" error={errors.phone}>
          <Input
            id="q-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            placeholder="Your phone number"
            autoComplete="tel"
            maxLength={40}
          />
        </Field>

        <Field id="q-industry" label="Industry" error={errors.industry} required>
          <Select value={values.industry} onValueChange={set("industry")}>
            <SelectTrigger id="q-industry" aria-invalid={!!errors.industry}>
              <SelectValue placeholder="Choose an industry" />
            </SelectTrigger>
            <SelectContent className="theme-paper rounded-xl">
              {INDUSTRIES.map((i) => (
                <SelectItem key={i} value={i}>
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field id="q-situation" label="Where your books stand" error={errors.situation}>
          <Select value={values.situation} onValueChange={set("situation")}>
            <SelectTrigger id="q-situation">
              <SelectValue placeholder="Choose the closest fit" />
            </SelectTrigger>
            <SelectContent className="theme-paper rounded-xl">
              {SITUATIONS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="q-message" label="Anything we should know?" error={errors.message}>
          <Textarea
            id="q-message"
            value={values.message}
            onChange={(e) => set("message")(e.target.value)}
            placeholder="Tell us what you’d like help with, and any deadlines we should know about."
            rows={5}
            maxLength={4000}
          />
        </Field>
      </div>

      <div className="rule-hairline mt-8" />
      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[46ch] text-[14px] leading-relaxed text-muted-foreground">
          No statements or account logins needed at this stage.
        </p>
        <Button type="submit" className="btn-glow gap-2 sm:min-w-[190px]" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

const Field = ({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) => (
  <div className="min-w-0">
    <Label htmlFor={id}>
      {label}
      {required && <span className="ml-1 text-primary">*</span>}
    </Label>
    <div className="mt-2">{children}</div>
    {error && (
      <p className="mt-1.5 text-[13px] text-destructive" role="alert">
        {error}
      </p>
    )}
  </div>
);

export default QuoteForm;
