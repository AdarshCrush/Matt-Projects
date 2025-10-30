import { NextResponse } from "next/server";
import { getCollectionById, getCollectionWithProducts } from "@/lib/shopify";

export async function GET(
  _req: Request,
  { params }: { params: { handle: string } }
) {
  try {
    const [collection, products] = await Promise.all([
      getCollectionById(params.handle),
      getCollectionWithProducts(params.handle),
    ]);

    return NextResponse.json({ success: true, collection, products });
  } catch (e: any) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 }
    );
  }
}
