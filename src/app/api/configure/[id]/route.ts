//  import { NextResponse } from "next/server";
// import { getCollectionById ,getCollectionWithProducts} from "../../../../lib/shopify"; // adjust path if needed

// // export async function GET(
// //   request: Request,
// //   { params }: { params: { id: string } }
// // ) {
// //   const { id } = params;

// //   try {
// //     const collection = await getCollectionById(id);

// //     return NextResponse.json({
// //       success: true,
// //       collection
// //      });
// //   } catch (error: any) {
// //     console.error("Error fetching collection:", error);

// //     return NextResponse.json(
// //       {
// //         success: false,
// //         message: error.message || "Failed to fetch collection",
// //       },
// //       { status: 500 }
// //     );
// //   }
// // }



// export async function GET(  request: Request,
//     { params }: { params: { id: string }}) {
//   const { id } = params; // ✅ get collection id from URL

//   try {
//     const products = await getCollectionWithProducts(id);

//     return NextResponse.json({
//       success: true,
//       collectionId: id,
//       products,
//     });
//   } catch (error) {
//     console.error("Error fetching collection products:", error);
//     return NextResponse.json(
//       {
//         success: false,
//         message: error || "Failed to fetch collection products",
//       },
//       { status: 500 }
//     );
//   }
// }
