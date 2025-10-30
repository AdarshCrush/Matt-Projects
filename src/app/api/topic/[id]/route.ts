import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // we'll create this file next

 import { adminClient, TOPICS_INDEX } from '@/lib/meilisearch/client';

 
// export async function GET(
//   req: Request,
//   context: { params: { id: string } } | Promise<{ params: { id: string } }>
// ) {
//   let id: string;
//   try {
//     const ctx = await Promise.resolve(context);
//     id = ctx.params.id;
//   } catch {
//     return NextResponse.json({ error: 'Invalid params' }, { status: 400 });
//   }

//   try {
//     const topic = await prisma.topic.findUnique({
//       where: { id },
//     });

//     if (!topic) {
//       return NextResponse.json({ error: 'Topic not found' }, { status: 404 });
//     }

//     return NextResponse.json(topic);
//   } catch (error) {
//     console.error('Error fetching topic:', error);
//     return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
//   }
// }


export async function GET(
  req: Request,
  context: { params: { id: string } } | Promise<{ params: { id: string } }>
) {
  let id: string;
  try {
    const ctx = await Promise.resolve(context);
    id = ctx.params.id;
  } catch {
    return NextResponse.json({ error: 'Invalid params' }, { status: 400 });
  }

  try {
    // 1️⃣ Access Meilisearch index
    const index = adminClient.index(TOPICS_INDEX);

    // 2️⃣ Fetch topic by ID from Meilisearch
    const topic = await index.getDocument(id).catch(() => null);

    // 3️⃣ Handle not found
    if (!topic) {
      return NextResponse.json({ error: 'Topic not found' }, { status: 404 });
    }

    // 4️⃣ Return topic from Meilisearch
    return NextResponse.json(topic);
  } catch (error) {
    console.error('Error fetching topic from Meilisearch:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


// 🧹 DELETE route — deletes from DB + queues Meilisearch deletion
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {

   const authHeader = request.headers.get("authorization");
  const xAdmin = request.headers.get("x-admin-secret");
  const tokenFromAuth = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;
  const token = tokenFromAuth ?? xAdmin;

  // Accept either CRON_SECRET (recommended) or ADMIN_API_SECRET to be flexible
  const allowed = [process.env.CRON_SECRET, process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY].filter(Boolean);
  if (!token || !allowed.includes(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const { id } = params;

  try {
  

    // 2️⃣ Queue delete job for Meilisearch
     // 2️⃣ Delete from Meilisearch
    const index = adminClient.index(TOPICS_INDEX);
    await index.deleteDocument(id);
  
      // 1️⃣ Delete from Prisma DB
    await prisma.topic.delete({
      where: { id },
    });
 


    // 3️⃣ Optional: immediate Meilisearch deletion (if you prefer direct delete)
    /*
    const index = adminClient.index(TOPICS_INDEX);
    await index.deleteDocument(id);
    */

    return NextResponse.json({
      success: true,
      message: 'Topic deleted successfully (queued for Meilisearch sync)',
    });
  } catch (error) {
    console.error('❌ Error deleting topic:', error);
    return NextResponse.json(
      { error: 'Failed to delete topic' },
      { status: 500 }
    );
  }
}
