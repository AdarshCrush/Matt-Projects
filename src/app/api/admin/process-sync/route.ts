// src/app/api/admin/process-sync/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { adminClient, PRODUCTS_INDEX } from "@/lib/meilisearch/client";

function normalizeProductData(shopifyProduct: any) {
  return {
    id: String(shopifyProduct.id),
    admin_graphql_api_id: shopifyProduct.admin_graphql_api_id,
    title: shopifyProduct.title,
    body_html: shopifyProduct.body_html,
    handle: shopifyProduct.handle,
    product_type: shopifyProduct.product_type,
    vendor: shopifyProduct.vendor,
    tags: shopifyProduct.tags ? shopifyProduct.tags.split(',').map((tag: string) => tag.trim()) : [],
    status: shopifyProduct.status,
    created_at: shopifyProduct.created_at,
    updated_at: shopifyProduct.updated_at,
    published_at: shopifyProduct.published_at,
    images: shopifyProduct.images ? shopifyProduct.images.map((img: any) => ({
      id: String(img.id),
      alt: img.alt,
      position: img.position,
      product_id: String(img.product_id),
      src: img.src,
      width: img.width,
      height: img.height,
      created_at: img.created_at,
      updated_at: img.updated_at
    })) : [],
    options: shopifyProduct.options ? shopifyProduct.options.map((opt: any) => ({
      id: String(opt.id),
      product_id: String(opt.product_id),
      name: opt.name,
      position: opt.position,
      values: opt.values || []
    })) : [],
    // CRITICAL: ADD VARIANTS DATA
    variants: shopifyProduct.variants ? shopifyProduct.variants.map((variant: any) => ({
      id: String(variant.id),
      admin_graphql_api_id: variant.admin_graphql_api_id,
      barcode: variant.barcode,
      compare_at_price: variant.compare_at_price,
      created_at: variant.created_at,
      fulfillment_service: variant.fulfillment_service,
      grams: variant.grams,
      image_id: variant.image_id ? String(variant.image_id) : null,
      inventory_item_id: String(variant.inventory_item_id),
      inventory_management: variant.inventory_management,
      inventory_policy: variant.inventory_policy,
      inventory_quantity: variant.inventory_quantity,
      old_inventory_quantity: variant.old_inventory_quantity,
      option1: variant.option1,
      option2: variant.option2,
      option3: variant.option3,
      position: variant.position,
      price: variant.price,
      product_id: String(variant.product_id),
      requires_shipping: variant.requires_shipping,
      sku: variant.sku,
      taxable: variant.taxable,
      title: variant.title,
      updated_at: variant.updated_at,
      weight: variant.weight,
      weight_unit: variant.weight_unit
    })) : [],
    published_scope: shopifyProduct.published_scope
  };
}

async function handleRequest(request: Request) {
  // Authentication
  const authHeader = request.headers.get("authorization");
  const xAdmin = request.headers.get("x-admin-secret");
  const tokenFromAuth = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;
  const token = tokenFromAuth ?? xAdmin;

  const allowed = [process.env.CRON_SECRET, process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY].filter(Boolean);
  if (!token || !allowed.includes(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Process a batch of queued sync items
    const pending = await prisma.meiliSync.findMany({
      where: { processed: false },
      take: 50,
      orderBy: { createdAt: "asc" },
    });

    const index = adminClient.index(PRODUCTS_INDEX);
    let processed = 0;
    let successful = 0;
    let failed = 0;

    console.log(`🔄 Processing ${pending.length} sync items...`);

    for (const item of pending) {
      try {
        const payload = item.payload as any;
        
        if (item.action === "create" || item.action === "update") {
          // Normalize Shopify product data for MeiliSearch
          const normalizedProduct = normalizeProductData(payload);
          
          // Log variant information for debugging
          console.log(`📦 ${item.action} product: ${normalizedProduct.title}`);
          console.log(`   Variants: ${normalizedProduct.variants?.length || 0}`);
          if (normalizedProduct.variants && normalizedProduct.variants.length > 0) {
            console.log(`   First variant price: ${normalizedProduct.variants[0].price}`);
          }
          
          await index.addDocuments([normalizedProduct]);
          console.log(`✅ Indexed product: ${normalizedProduct.title}`);
        } else if (item.action === "delete") {
          await index.deleteDocument(String(payload.id));
          console.log(`🗑️ Deleted product: ${payload.id}`);
        }

        await prisma.meiliSync.update({
          where: { id: item.id },
          data: { processed: true },
        });

        processed++;
        successful++;
      } catch (err) {
        console.error("❌ Sync item failed:", item.id, err);
        await prisma.meiliSync.update({
          where: { id: item.id },
          data: { 
            tries: item.tries + 1, 
            lastError: String((err as Error).message ?? err).slice(0, 1000) 
          },
        });
        failed++;
      }
    }

    console.log(`📊 Sync completed: ${successful} successful, ${failed} failed`);

    return NextResponse.json({ 
      processed, 
      successful,
      failed,
      total: pending.length 
    });
  } catch (err) {
    console.error("❌ process-sync failed:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  return handleRequest(request);
}

export async function POST(request: Request) {
  return handleRequest(request);
}