// src/app/api/collection/route.ts
import { NextResponse } from "next/server";
import { getCollections } from "@/lib/shopify";

export async function GET() {
  try {
    const collections = await getCollections();
    return NextResponse.json({ success: true, collections });
  } catch (e: any) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}
