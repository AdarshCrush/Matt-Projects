 
import { NextResponse } from "next/server";
import prisma from '@/lib/prisma'; // we'll create this file next


export async function POST(req: Request) {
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

    // immediate response — meili sync is handled by middleware which enqueues a job
    return NextResponse.json(topic, { status: 201 });
  } catch (err) {
    console.error('Create topic failed', err);
    return new NextResponse('Failed', { status: 500 });
  }
}


 
