import { NextResponse } from 'next/server';
import { handleProductWebhook } from '@/lib/shopify/webhooks';
import crypto from 'crypto';

export async function POST(request: Request) {
  let body: string = '';
  
  try {
    body = await request.text();
    const signature = request.headers.get('x-shopify-hmac-sha256');
    const topic = request.headers.get('x-shopify-topic');
    const shopDomain = request.headers.get('x-shopify-shop-domain');

    console.log('='.repeat(50));
    console.log('🔄 WEBHOOK RECEIVED');
    console.log('='.repeat(50));
    console.log('Shop:', shopDomain);
    console.log('Topic:', topic);
    console.log('Body length:', body.length);
    console.log('Signature present:', !!signature);

    // Log first 200 chars of body for debugging
    console.log('Body preview:', body.substring(0, 200) + '...');

    // Verify webhook signature
    const webhookSecret = process.env.SHOPIFY_WEBHOOK_SECRET;
    if (webhookSecret && signature) {
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(body)
        .digest('base64');

      if (signature !== expectedSignature) {
        console.error('❌ SIGNATURE VERIFICATION FAILED');
        console.log('Expected:', expectedSignature);
        console.log('Received:', signature);
        return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
      }
      console.log('✅ Signature verified');
    } else {
      console.warn('⚠️ Skipping signature verification');
    }

    if (!topic) {
      console.error('❌ Missing topic header');
      return NextResponse.json({ error: 'Missing topic' }, { status: 400 });
    }

    const payload = JSON.parse(body);
    
    console.log('Processing webhook...');
    const result = await handleProductWebhook(payload, topic);

    console.log('✅ Webhook processed successfully');
    console.log('Result:', JSON.stringify(result, null, 2));
    
    return NextResponse.json({ 
      success: true, 
      processed: true,
      ...result 
    });

  } catch (error: any) {
    console.error('❌ WEBHOOK PROCESSING FAILED:');
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
    console.log('Body that caused error:', body.substring(0, 500));
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Webhook processing failed',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}