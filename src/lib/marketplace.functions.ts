import { createServerFn } from "@tanstack/react-start";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { searchProducts, type Product } from "@/lib/products";

export type CatalogProduct = {
  id: string; productName: string; category: string; categoryId: string; subcategory: string;
  brand?: string; brandId?: string; model?: string; shortDescription: string; description: string;
  image: string; galleryImages: string[]; specifications: Record<string,string>; features: string[];
  applications: string[]; availability: string; featured: boolean; newProduct: boolean; keywords: string[];
  viewCount?: number; requestCount?: number;
};
export type CatalogCategory = { id: string; name: string; description: string; imageUrl: string; sortOrder: number };
export type CatalogBrand = { id: string; name: string; description: string; logoUrl: string | null; productCount: number };
const idSchema = z.string().trim().min(1).max(120);
async function signedAssetMap(urls:string[]){
 const paths=[...new Set(urls.filter(url=>url.startsWith("storage://catalog-product-images/")))];
 if(!paths.length)return new Map<string,string>();
 const {supabaseAdmin}=await import("@/integrations/supabase/client.server");
 const rows=await Promise.all(paths.map(async path=>{const storagePath=path.slice("storage://catalog-product-images/".length);const {data,error}=await supabaseAdmin.storage.from("catalog-product-images").createSignedUrl(storagePath,3600);return error?null:[path,data.signedUrl] as const;}));
 return new Map(rows.filter((item):item is readonly [string,string]=>item!==null));
}
function resolveImageUrl(url:string|null|undefined, signed:Map<string,string>){const value=url??"/catalog/image.webp";return signed.get(value)??value;}
function publicServerClient(){
 const url=process.env["SUPABASE_URL"];
 const key=process.env["SUPABASE_PUBLISHABLE_KEY"];
 if(!url||!key)throw new Error("The product catalog is temporarily unavailable.");
 return createClient<Database>(url,key,{auth:{storage:undefined,persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(typeof Request!=="undefined"&&input instanceof Request?input.headers:undefined);if(init?.headers)new Headers(init.headers).forEach((value,name)=>headers.set(name,value));if(key.startsWith("sb_")&&headers.get("Authorization")===`Bearer ${key}`)headers.delete("Authorization");headers.set("apikey",key);return fetch(input,{...init,headers});}}});
}

const mapCatalogRows = (rows: Array<Record<string, unknown>>): CatalogProduct[] => rows.map((row) => {
  const brandValue=row["catalog_brands"];
  const categoryValue=row["catalog_categories"];
  const brandRow = Array.isArray(brandValue) ? brandValue[0] : brandValue;
  const categoryRow = Array.isArray(categoryValue) ? categoryValue[0] : categoryValue;
  const images = Array.isArray(row["product_images"]) ? row["product_images"] as Array<{image_url:string;position:number}> : [];
  const specs = Array.isArray(row["product_specifications"]) ? row["product_specifications"] as Array<{name:string;value:string;position:number}> : [];
  const brandName=(brandRow as {name?:string}|null)?.name;
  const brandId=typeof row["brand_id"] === "string" ? row["brand_id"] : undefined;
  const model=typeof row["model"] === "string" ? row["model"] : undefined;
  return {
    id: String(row["id"]), productName: String(row["product_name"]), category: String((categoryRow as {name?:string}|null)?.name ?? ""), categoryId: String(row["category_id"]),
    subcategory: String(row["subcategory"]), ...(brandName?{brand:brandName}:{}), ...(brandId?{brandId}:{}),
    ...(model?{model}:{}), shortDescription: String(row["short_description"]), description: String(row["description"]),
    image: images[0]?.image_url ?? "/catalog/image.webp", galleryImages: images.sort((a,b) => a.position-b.position).map((image) => image.image_url),
    specifications: Object.fromEntries(specs.sort((a,b) => a.position-b.position).map((spec) => [spec.name,spec.value])),
    features: row["features"] as string[], applications: row["applications"] as string[], availability: String(row["availability"]), featured: Boolean(row["featured"]),
    newProduct: Boolean(row["new_product"]), keywords: row["keywords"] as string[], viewCount: Number(row["view_count"]), requestCount: Number(row["request_count"]),
  };
});

async function readCatalog() {
  const client=publicServerClient();
  const { data, error } = await client.from("catalog_products").select("*, catalog_categories(name), catalog_brands(name), product_images(image_url,position), product_specifications(name,value,position)").eq("active", true).order("sort_order");
  if (error) throw new Error("The product catalog is temporarily unavailable.");
  const products=mapCatalogRows((data ?? []) as unknown as Array<Record<string, unknown>>);
  const signed=await signedAssetMap(products.flatMap(product=>product.galleryImages));
  for(const product of products){product.galleryImages=product.galleryImages.map(image=>resolveImageUrl(image,signed));product.image=product.galleryImages[0]??product.image;}
  return products;
}
export const listCatalogProducts = createServerFn({method:"GET"}).handler(async () => readCatalog());
export const listCatalogCategories = createServerFn({method:"GET"}).handler(async () => {
  const client=publicServerClient();
  const {data,error}=await client.from("catalog_categories").select("id,name,description,image_url,sort_order").eq("active",true).order("sort_order");
  if(error) throw new Error("Categories are temporarily unavailable.");
  const signed=await signedAssetMap((data??[]).map(row=>row.image_url??""));
  return (data??[]).map((row)=>({id:row.id,name:row.name,description:row.description,imageUrl:resolveImageUrl(row.image_url,signed),sortOrder:row.sort_order}));
});
export const getCatalogCategory=createServerFn({method:"GET"}).inputValidator((input:{categoryId:string})=>({categoryId:idSchema.parse(input.categoryId)})).handler(async({data})=>{
 const client=publicServerClient();const {data:row,error}=await client.from("catalog_categories").select("id,name,description,image_url,sort_order").eq("id",data.categoryId).eq("active",true).maybeSingle();
  if(error)throw new Error("Category is temporarily unavailable.");if(!row)return null;const signed=await signedAssetMap([row.image_url??""]);return {id:row.id,name:row.name,description:row.description,imageUrl:resolveImageUrl(row.image_url,signed),sortOrder:row.sort_order};
});
export const listCategoryBrands = createServerFn({method:"GET"}).inputValidator((input:{categoryId:string})=>({categoryId:idSchema.parse(input.categoryId)})).handler(async({data})=>{
  const client=publicServerClient();
  const [{data:links,error},{data:products,error:productsError}]=await Promise.all([client.from("catalog_category_brands").select("brand_id,catalog_brands(id,name,description,logo_url)").eq("category_id",data.categoryId),client.from("catalog_products").select("id,brand_id").eq("category_id",data.categoryId).eq("active",true)]);
  if(error||productsError) throw new Error("Brands are temporarily unavailable.");
  const unique=new Map<string,CatalogBrand>();
  for(const link of links??[]){const brand=Array.isArray(link.catalog_brands)?link.catalog_brands[0]:link.catalog_brands;if(!brand)continue;const count=(products??[]).filter(product=>product.brand_id===brand.id).length;if(count)unique.set(brand.id,{id:brand.id,name:brand.name,description:brand.description,logoUrl:brand.logo_url,productCount:count});}
  const rows=[...unique.values()].sort((a,b)=>a.name.localeCompare(b.name));const signed=await signedAssetMap(rows.flatMap(row=>row.logoUrl?[row.logoUrl]:[]));
  return rows.map(row=>({...row,logoUrl:row.logoUrl?resolveImageUrl(row.logoUrl,signed):null}));
});
export const listCatalogBrands=createServerFn({method:"GET"}).handler(async()=>{
 const client=publicServerClient();
 const {data,error}=await client.from("catalog_brands").select("id,name,description,logo_url,catalog_products(id)").order("name");
 if(error)throw new Error("Brands are temporarily unavailable.");
 const rows=(data??[]).map(row=>({id:row.id,name:row.name,description:row.description,logoUrl:row.logo_url,productCount:Array.isArray(row.catalog_products)?row.catalog_products.length:0})).filter(row=>row.productCount>0);const signed=await signedAssetMap(rows.flatMap(row=>row.logoUrl?[row.logoUrl]:[]));
 return rows.map(row=>({...row,logoUrl:row.logoUrl?resolveImageUrl(row.logoUrl,signed):null}));
});
const enquirySchema=z.object({name:z.string().trim().min(1).max(100),company:z.string().trim().max(120),email:z.string().trim().email().max(254),phone:z.string().trim().min(7).max(30),city:z.string().trim().max(100),message:z.string().trim().min(1).max(2000),items:z.array(z.object({productId:idSchema,quantity:z.number().int().min(1).max(1000000)})).min(1).max(30)});
export const submitCatalogEnquiry=createServerFn({method:"POST"}).inputValidator((input:unknown)=>enquirySchema.parse(input)).handler(async({data})=>{
  const client=publicServerClient();
  const {data:id,error}=await client.rpc("submit_catalog_enquiry",{payload:data as unknown as Database["public"]["Functions"]["submit_catalog_enquiry"]["Args"]["payload"]});
  if(error||!id)throw new Error(error?.message??"Your enquiry could not be submitted.");
  return {id};
});
export const recordProductView=createServerFn({method:"POST"}).inputValidator((input:{productId:string})=>({productId:idSchema.parse(input.productId)})).handler(async({data})=>{
  const client=publicServerClient();
  const {error}=await client.rpc("record_catalog_product_view",{product_key:data.productId});if(error)throw new Error("Could not update product analytics.");return {ok:true};
});
export const getCatalogProduct=createServerFn({method:"GET"}).inputValidator((input:{productId:string})=>({productId:idSchema.parse(input.productId)})).handler(async({data})=>{const products=await readCatalog();const product=products.find(row=>row.id===data.productId);if(!product)throw new Error("Product not found.");return product;});
const statusSchema=z.enum(["pending","contacted","quoted","completed"]);
export const adminOverview=createServerFn({method:"GET"}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data:allowed,error:roleError}=await context.supabase.rpc("has_role",{_user_id:context.userId,_role:"admin"});if(roleError||!allowed)throw new Error("Administrator access required.");
 const [products,categories,brands,enquiries,recent,requested,viewed,categoryRows,brandRows,productRows]=await Promise.all([
  context.supabase.from("catalog_products").select("id",{count:"exact",head:true}),context.supabase.from("catalog_categories").select("id",{count:"exact",head:true}),context.supabase.from("catalog_brands").select("id",{count:"exact",head:true}),context.supabase.from("enquiries").select("id",{count:"exact",head:true}),context.supabase.from("enquiries").select("id,name,company,email,phone,city,product,quantity,message,status,created_at,enquiry_items(id,product_id,product_name,brand_name,model,quantity)").order("created_at",{ascending:false}).limit(100),context.supabase.from("catalog_products").select("id,product_name,request_count").order("request_count",{ascending:false}).limit(5),context.supabase.from("catalog_products").select("id,product_name,view_count").order("view_count",{ascending:false}).limit(5),context.supabase.from("catalog_categories").select("id,name,description,image_url,sort_order,active").order("sort_order"),context.supabase.from("catalog_brands").select("id,name,description,logo_url,catalog_category_brands(category_id),catalog_products(id,active)").order("name"),context.supabase.from("catalog_products").select("*,catalog_categories(name),catalog_brands(name),product_images(id,image_url,position,is_primary),product_specifications(name,value,position)").order("sort_order"),
 ]); if([products,categories,brands,enquiries,recent,requested,viewed].some((r)=>r.error))throw new Error("Dashboard data could not be loaded.");
 if(categoryRows.error||brandRows.error||productRows.error)throw new Error("Dashboard catalog could not be loaded.");
 return {counts:{products:products.count??0,categories:categories.count??0,brands:brands.count??0,enquiries:enquiries.count??0},enquiries:recent.data??[],mostRequested:requested.data??[],mostViewed:viewed.data??[],categories:categoryRows.data??[],brands:brandRows.data??[],products:mapCatalogRows((productRows.data??[]) as unknown as Array<Record<string,unknown>>)};
});
export const adminSaveCategory=createServerFn({method:"POST"}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>z.object({id:idSchema,name:z.string().trim().min(1).max(120),description:z.string().trim().max(500),imageUrl:z.string().trim().max(1000),sortOrder:z.number().int().min(-10000).max(10000)}).parse(input)).handler(async({data,context})=>{await assertAdmin(context.supabase,context.userId);const {error}=await context.supabase.from("catalog_categories").upsert({id:data.id,name:data.name,description:data.description,image_url:data.imageUrl||null,sort_order:data.sortOrder});if(error)throw new Error("Category could not be saved.");return {ok:true};});
export const adminDeleteCategory=createServerFn({method:"POST"}).middleware([requireSupabaseAuth]).inputValidator((input:{id:string})=>({id:idSchema.parse(input.id)})).handler(async({data,context})=>{await assertAdmin(context.supabase,context.userId);const {error}=await context.supabase.from("catalog_categories").delete().eq("id",data.id);if(error)throw new Error("This category still contains products, so it could not be deleted.");return {ok:true};});
export const adminSaveBrand=createServerFn({method:"POST"}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>z.object({id:idSchema,name:z.string().trim().min(1).max(120),description:z.string().trim().max(500),logoUrl:z.string().trim().max(1000),categoryIds:z.array(idSchema).max(100)}).parse(input)).handler(async({data,context})=>{await assertAdmin(context.supabase,context.userId);const {error}=await context.supabase.from("catalog_brands").upsert({id:data.id,name:data.name,description:data.description,logo_url:data.logoUrl||null});if(error)throw new Error("Brand could not be saved.");const {error:clearError}=await context.supabase.from("catalog_category_brands").delete().eq("brand_id",data.id);if(clearError)throw new Error("Brand categories could not be updated.");if(data.categoryIds.length){const {error:linkError}=await context.supabase.from("catalog_category_brands").insert(data.categoryIds.map(category_id=>({category_id,brand_id:data.id})));if(linkError)throw new Error("Brand categories could not be updated.");}return {ok:true};});
export const adminDeleteBrand=createServerFn({method:"POST"}).middleware([requireSupabaseAuth]).inputValidator((input:{id:string})=>({id:idSchema.parse(input.id)})).handler(async({data,context})=>{await assertAdmin(context.supabase,context.userId);const {error}=await context.supabase.from("catalog_brands").delete().eq("id",data.id);if(error)throw new Error("Brand could not be deleted.");return {ok:true};});
const productSchema=z.object({id:idSchema,productName:z.string().trim().min(1).max(300),categoryId:idSchema,brandId:z.string().max(120),subcategory:z.string().trim().max(120),model:z.string().trim().max(120),shortDescription:z.string().trim().max(500),description:z.string().trim().max(5000),imageUrls:z.array(z.string().trim().min(1).max(1000)).min(1).max(12),availability:z.string().trim().min(1).max(200),featured:z.boolean(),newProduct:z.boolean(),features:z.array(z.string().trim().min(1).max(200)).max(50),applications:z.array(z.string().trim().min(1).max(200)).max(50),specifications:z.record(z.string(),z.string().trim().max(300)).default({})});
export const adminSaveProduct=createServerFn({method:"POST"}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>productSchema.parse(input)).handler(async({data,context})=>{await assertAdmin(context.supabase,context.userId);const {error}=await context.supabase.from("catalog_products").upsert({id:data.id,product_name:data.productName,category_id:data.categoryId,brand_id:data.brandId||null,subcategory:data.subcategory,model:data.model||null,short_description:data.shortDescription,description:data.description,availability:data.availability,featured:data.featured,new_product:data.newProduct,features:data.features,applications:data.applications});if(error)throw new Error("Product could not be saved.");if(data.brandId){const {error:associationError}=await context.supabase.from("catalog_category_brands").upsert({category_id:data.categoryId,brand_id:data.brandId});if(associationError)throw new Error("Product saved, but its brand/category association could not be updated.");}const {error:clearSpecsError}=await context.supabase.from("product_specifications").delete().eq("product_id",data.id);if(clearSpecsError)throw new Error("Product was saved, but its specifications could not be updated.");const specs=Object.entries(data.specifications).filter(([name,value])=>name.trim()&&value.trim()).map(([name,value],position)=>({product_id:data.id,name:name.trim(),value:value.trim(),position}));if(specs.length){const {error:specError}=await context.supabase.from("product_specifications").insert(specs);if(specError)throw new Error("Product was saved, but its specifications could not be updated.");}const {error:deleteImagesError}=await context.supabase.from("product_images").delete().eq("product_id",data.id);if(deleteImagesError)throw new Error("Product was saved, but its images could not be updated.");const imageRows=data.imageUrls.map((image_url,position)=>({product_id:data.id,image_url,alt_text:data.productName,position,is_primary:position===0}));const {error:imageError}=await context.supabase.from("product_images").insert(imageRows);if(imageError)throw new Error("The product was saved, but its images could not be updated.");return {ok:true};});
export const adminDeleteProduct=createServerFn({method:"POST"}).middleware([requireSupabaseAuth]).inputValidator((input:{id:string})=>({id:idSchema.parse(input.id)})).handler(async({data,context})=>{await assertAdmin(context.supabase,context.userId);const {error}=await context.supabase.from("catalog_products").update({active:false}).eq("id",data.id);if(error)throw new Error("Product could not be removed.");return {ok:true};});
export const adminUpdateEnquiryStatus=createServerFn({method:"POST"}).middleware([requireSupabaseAuth]).inputValidator((input:{id:string;status:string})=>z.object({id:idSchema,status:statusSchema}).parse(input)).handler(async({data,context})=>{await assertAdmin(context.supabase,context.userId);const {error}=await context.supabase.from("enquiries").update({status:data.status}).eq("id",data.id);if(error)throw new Error("Enquiry status could not be updated.");return {ok:true};});
export type CategoryBrandPair={categoryId:string;brandId:string};
export function deriveBrandsFromProducts(products:Product[]):Array<{id:string;name:string;count:number}>{const brands=new Map<string,{id:string;name:string;count:number}>();for(const p of products){if(!p.brand)continue;const id=p.brand.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");const item=brands.get(id)??{id,name:p.brand,count:0};item.count++;brands.set(id,item);}return [...brands.values()].sort((a,b)=>a.name.localeCompare(b.name));}
export function searchCatalog(query:string,items:CatalogProduct[]){const compatible:Product[]=items.map(p=>({id:p.id,productName:p.productName,category:p.category,subcategory:p.subcategory,...(p.brand?{brand:p.brand}:{}),...(p.model?{model:p.model}:{}),shortDescription:p.shortDescription,description:p.description,image:p.image,galleryImages:p.galleryImages,specifications:p.specifications,features:p.features,applications:p.applications,availability:p.availability,featured:p.featured,newProduct:p.newProduct,keywords:p.keywords}));const byId=new Map(items.map(p=>[p.id,p]));return searchProducts(query,compatible).map(p=>byId.get(p.id)).filter((p):p is CatalogProduct=>p!==undefined);}
async function assertAdmin(client:SupabaseClient<Database>,userId:string){const {data,error}=await client.rpc("has_role",{_user_id:userId,_role:"admin"});if(error||!data)throw new Error("Administrator access required.");}
