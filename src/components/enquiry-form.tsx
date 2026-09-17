import { useState, type FormEvent } from "react";
import { Send, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = { productName?: string; compact?: boolean };
export function EnquiryForm({ productName = "", compact = false }: Props) {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const { error: insertError } = await supabase.from("enquiries").insert({
      name: String(form.get("name") || "").trim(),
      company: String(form.get("company") || "").trim() || null,
      email: String(form.get("email") || "").trim(),
      product: String(form.get("product") || "").trim(),
      quantity: String(form.get("quantity") || "").trim() || null,
      message: String(form.get("message") || "").trim(),
    });
    setBusy(false);
    if (insertError) {
      setError("Sorry, your enquiry could not be submitted. Please try again.");
      return;
    }
    setSent(true);
  }

  if (sent) return <div className="rounded-2xl bg-accent p-6 text-sm font-medium text-accent-foreground">Thank you for your enquiry. Your request has been received and our team will contact you by email.</div>;
  return <form onSubmit={submit} className={`grid gap-5 ${compact ? "" : "rounded-3xl bg-surface p-6 sm:p-9"}`}>
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Name *"><Input name="name" required maxLength={100}/></Field><Field label="Company Name"><Input name="company" maxLength={120}/></Field></div>
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Email *"><Input name="email" type="email" required maxLength={255}/></Field><Field label="Quantity"><Input name="quantity" maxLength={50}/></Field></div>
    <Field label={productName ? "Product Name" : "Product / Requirement *"}><Input name="product" defaultValue={productName} readOnly={Boolean(productName)} required maxLength={300}/></Field>
    <Field label="Requirement / Message *"><Textarea name="message" required maxLength={1500} rows={5}/></Field>
    {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
    <Button type="submit" size="lg" disabled={busy} className="w-full sm:w-fit">{busy ? <Loader2 className="animate-spin" /> : <Send />}{busy ? "Submitting…" : productName ? "Send Enquiry" : "Submit Enquiry"}</Button>
  </form>;
}
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="grid gap-1.5 text-sm font-semibold">{label}{children}</label>; }
