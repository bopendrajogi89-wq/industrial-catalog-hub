import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { BUSINESS_EMAIL } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = { productName?: string; compact?: boolean };
export function EnquiryForm({ productName = "", compact = false }: Props) {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Product enquiry: ${String(form.get("product") || "General requirement").slice(0, 140)}`;
    const body = ["Name: " + form.get("name"), "Company: " + form.get("company"), "Email: " + form.get("email"), "Product / Requirement: " + form.get("product"), "Quantity: " + form.get("quantity"), "", String(form.get("message"))].join("\n");
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  if (sent) return <div className="border-l-4 border-primary bg-accent p-5 text-sm font-medium">Thank you for your enquiry. Your request has been received and our team will contact you by email.</div>;
  return <form onSubmit={submit} className={`grid gap-4 ${compact ? "" : "rounded-md border border-border bg-card p-5 shadow-sm sm:p-7"}`}>
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Name *"><Input name="name" required maxLength={100}/></Field><Field label="Company Name"><Input name="company" maxLength={120}/></Field></div>
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Email *"><Input name="email" type="email" required maxLength={255}/></Field><Field label="Quantity"><Input name="quantity" maxLength={50}/></Field></div>
    <Field label={productName ? "Product Name" : "Product / Requirement *"}><Input name="product" defaultValue={productName} readOnly={Boolean(productName)} required maxLength={300}/></Field>
    <Field label="Requirement / Message *"><Textarea name="message" required maxLength={1500} rows={5}/></Field>
    <Button type="submit" size="lg" className="w-full sm:w-fit"><Send />{productName ? "Send Enquiry" : "Submit Enquiry"}</Button>
  </form>;
}
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="grid gap-1.5 text-sm font-semibold">{label}{children}</label>; }
