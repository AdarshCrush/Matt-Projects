import { NextResponse } from 'next/server';
import { adminClient, searchClient } from '@/lib/meilisearch/client';
import { TOPICS_INDEX, Topic } from '@/lib/meilisearch/indexes';
import prisma from '@/lib/prisma'; // we'll create this file next

export async function GET() {
   try {
    const index = searchClient.index(TOPICS_INDEX);
    const documents = await index.getDocuments({ limit: 100 });
    return NextResponse.json(documents);
  } catch (error) {
    console.error('Error fetching topics:', error);
    return NextResponse.json({ error: 'Failed to fetch topics' }, { status: 500 });
  }
}

// export async function POST(request: Request) {
//    try {
//     const topic: Topic = await request.json();
//     const index = adminClient.index(TOPICS_INDEX);
//     const result = await index.addDocuments([{
//       ...topic
       
//     }]);
//     return NextResponse.json(result,{ status: 201 });
//   } catch (error) {
//     console.error('Error adding topic:', error);
//     return NextResponse.json({ error: 'Failed to add topic' }, { status: 500 });
//   }
// }

 
export async function POST(req: Request) {
    const authHeader = req.headers.get("authorization");
  const xAdmin = req.headers.get("x-admin-secret");
  const tokenFromAuth = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;
  const token = tokenFromAuth ?? xAdmin;

  // Accept either CRON_SECRET (recommended) or ADMIN_API_SECRET to be flexible
  const allowed = [process.env.CRON_SECRET, process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY].filter(Boolean);
  if (!token || !allowed.includes(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const { title, description, technology, status } = body;

  // basic validation
  if (!title || !Array.isArray(technology)) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  try {
    const topic = await prisma.topic.create({
      data: {
        title,
        description,
        technology,
        status, // ensure client sends one of: 'draft'|'published'|'archived'
      },
    });

    await fetch(`http://localhost:3000/api/admin/process-sync`, {
  method: "POST",
  headers: {
    "x-admin-secret": token,
  },
});


    // immediate response — meili sync is handled by middleware which enqueues a job
    return NextResponse.json(topic,{ status: 201 });
  } catch (err) {
    console.error('Create topic failed', err);
    return new NextResponse('Failed', { status: 500 });
  }
}


 