import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Loader2, Send, Trash2 } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEnquiryCart, useMarketplaceData } from "@/components/marketplace-shell";
import { submitCatalogEnquiry } from "@/lib/marketplace.functions";
import { BUSINESS_EMAIL } from "@/lib/products";

type Props={productName?:string;compact?:boolean};
export function EnquiryForm({productName="",compact=false}:Props){
 const cart=useEnquiryCart();const {products}=useMarketplaceData();const submit=useServerFn(submitCatalogEnquiry);
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [submittedId,setSubmittedId]=useState("");
 useEffect(()=>{if(!productName)return;const found=products.find(product=>product.productName===productName);if(found&&!cart.items.some(item=>item.productId===found.id))cart.add(found);},[productName,products,cart.items,cart.add]);
 const lines=cart.items.map(line=>({line,product:products.find(product=>product.id===line.productId)})).filter(item=>item.product!==undefined);
 async function handleSubmit(event:FormEvent<HTMLFormElement>){event.preventDefault();if(busy)return;if(lines.length===0){setError("Add at least one product to your enquiry list.");return;}setBusy(true);setError("");const form=new FormData(event.currentTarget);try{const result=await submit({data:{name:String(form.get("name")??""),company:String(form.get("company")??""),email:String(form.get("email")??""),phone:String(form.get("phone")??""),city:String(form.get("city")??""),message:String(form.get("message")??""),items:lines.map(({line})=>line)}});setSubmittedId(result.id);cart.clear();}catch(cause){setError(cause instanceof Error?cause.message:"Your enquiry could not be submitted. Please try again.");}finally{setBusy(false);}}
 if(submittedId)return <div className="rounded-lg border border-primary/25 bg-card p-6"><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Enquiry received</p><h2 className="mt-2 text-xl font-bold">Your request is saved.</h2><p className="mt-2 text-sm text-muted-foreground">Reference: {submittedId}</p><p className="mt-2 text-sm text-muted-foreground">The team’s contact email is <a className="font-semibold text-foreground underline" href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.</p></div>;
 return <form onSubmit={handleSubmit} className={`grid gap-5 ${compact?"":"rounded-lg bg-card p-5 sm:p-7"}`}>
  <section className="grid gap-3"><div className="flex items-center justify-between"><div><h2 className="font-display text-lg font-bold">Enquiry list</h2><p className="mt-1 text-xs text-muted-foreground">{lines.length} {lines.length===1?"product":"products"}</p></div><Button asChild size="sm" variant="outline"><Link to="/products" search={{q:"",category:"",brand:""}}>Add products</Link></Button></div>
  {lines.length?lines.map(({line,product})=>product?<article key={line.productId} className="grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 rounded-md bg-background p-3"><img src={product.image} alt="" className="size-[52px] rounded bg-card object-contain"/><div className="min-w-0"><p className="line-clamp-2 text-xs font-semibold">{product.productName}</p><p className="mt-1 truncate text-[10px] text-muted-foreground">{product.brand??product.category}{product.model?` · ${product.model}`:""}</p></div><div className="flex items-center gap-1"><label className="sr-only" htmlFor={`quantity-${product.id}`}>Quantity for {product.productName}</label><Input id={`quantity-${product.id}`} type="number" min="1" max="1000000" value={line.quantity} onChange={event=>cart.setQuantity(product.id,Number(event.target.value)||1)} className="h-9 w-[76px] text-center"/><Button type="button" size="icon" variant="ghost" aria-label={`Remove ${product.productName}`} onClick={()=>cart.remove(product.id)}><Trash2 className="size-4"/></Button></div></article>:null):<p className="rounded-md bg-background p-4 text-sm text-muted-foreground">No products selected yet. Add products before sending your requirement.</p>}
  </section>
  <div className="grid gap-4 sm:grid-cols-2"><Field label="Name *"><Input name="name" autoComplete="name" required maxLength={100}/></Field><Field label="Company"><Input name="company" autoComplete="organization" maxLength={120}/></Field><Field label="Phone *"><Input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30}/></Field><Field label="Email *"><Input name="email" type="email" autoComplete="email" required maxLength={254}/></Field><Field label="City"><Input name="city" autoComplete="address-level2" maxLength={100}/></Field></div>
  <Field label="Additional message *"><Textarea name="message" required maxLength={2000} rows={4} placeholder="Share your application, preferred specifications, or any other details."/></Field>
  {error&&<p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
  <Button type="submit" size="lg" disabled={busy||lines.length===0} className="w-full sm:w-fit">{busy?<Loader2 className="animate-spin"/>:<Send/>}{busy?"Sending request…":"Submit enquiry"}</Button>
  <p className="text-xs leading-5 text-muted-foreground">Your enquiry is saved for the Agarwal Industrial Mart team. Contact: <a className="underline" href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.</p>
 </form>;
}
function Field({label,children}:{label:string;children:ReactNode}){return <label className="grid gap-1.5 text-xs font-semibold text-muted-foreground">{label}{children}</label>}