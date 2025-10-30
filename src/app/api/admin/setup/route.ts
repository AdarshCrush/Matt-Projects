// src/app/api/admin/setup/route.ts
import { NextResponse } from 'next/server';
import { setupTopicsIndex } from '@/lib/meilisearch/indexes';

export async function POST() {
  await setupTopicsIndex();
  return NextResponse.json({ message: 'Topics index initialized ✅' });
}
