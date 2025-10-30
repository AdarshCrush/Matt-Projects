import { NextResponse } from "next/server";
import { getProducts } from "../../../lib/shopify"; // adjust import path if needed

export async function GET() {
  try {
    const products = await getProducts();

    return NextResponse.json({
      success: true,
      products,
    });
  } catch (error: any) {
    console.error("Error fetching products:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to fetch products",
      },
      { status: 500 }
    );
  }
}


