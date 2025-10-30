const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN
const SHOPIFY_ADMIN_ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;

if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_ADMIN_ACCESS_TOKEN) {
  console.error('❌ Missing Shopify environment variables');
  console.log('Please set:');
  console.log('  - SHOPIFY_STORE_URL');
  console.log('  - SHOPIFY_ACCESS_TOKEN');
  process.exit(1);
}

// Your webhook URL (update this with your actual URL)
// For development, use your LocalTunnel or ngrok URL
const WEBHOOK_BASE_URL = process.env.WEBHOOK_BASE_URL || 'https://your-domain.com';

const webhooks = [
  {
    topic: 'products/create',
    address: `${WEBHOOK_BASE_URL}/api/shopify/webhooks`,
    format: 'json'
  },
  {
    topic: 'products/update',
    address: `${WEBHOOK_BASE_URL}/api/shopify/webhooks`, 
    format: 'json'
  },
  {
    topic: 'products/delete',
    address: `${WEBHOOK_BASE_URL}/api/shopify/webhooks`,
    format: 'json'
  }
];

async function setupShopifyWebhook(webhook: any) {
  try {
    const response = await fetch(
      `https://${SHOPIFY_STORE_DOMAIN}/admin/api/2024-01/webhooks.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN!,
        },
        body: JSON.stringify({ webhook }),
      }
    );

    if (response.ok) {
      const data = await response.json();
      console.log(`✅ Webhook created: ${webhook.topic}`);
      console.log(`   ID: ${data.webhook.id}`);
      return true;
    } else {
      const error = await response.text();
      console.error(`❌ Failed to create webhook: ${webhook.topic}`);
      console.error(`   Status: ${response.status}`);
      console.error(`   Error: ${error}`);
      return false;
    }
  } catch (error) {
    console.error(`❌ Error creating webhook ${webhook.topic}:`, error);
    return false;
  }
}

async function listExistingWebhooks() {
  try {
    const response = await fetch(
      `https://${SHOPIFY_STORE_DOMAIN}/admin/api/2024-01/webhooks.json`,
      {
        headers: {
          'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN!,
        },
      }
    );

    if (response.ok) {
      const data = await response.json();
      return data.webhooks || [];
    }
    return [];
  } catch (error) {
    console.error('Error listing webhooks:', error);
    return [];
  }
}

async function deleteWebhook(webhookId: number) {
  try {
    const response = await fetch(
      `https://${SHOPIFY_STORE_DOMAIN}/admin/api/2024-01/webhooks/${webhookId}.json`,
      {
        method: 'DELETE',
        headers: {
          'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN!,
        },
      }
    );

    if (response.ok) {
      console.log(`   Deleted old webhook: ${webhookId}`);
    }
  } catch (error) {
    console.error(`   Error deleting webhook ${webhookId}:`, error);
  }
}

async function setupShopifyWebhooks() {
  console.log('🚀 Setting up Shopify webhooks...\n');
  console.log(`Store: ${SHOPIFY_STORE_DOMAIN}`);
  console.log(`Webhook URL: ${WEBHOOK_BASE_URL}\n`);

  // List existing webhooks
  console.log('📋 Checking existing webhooks...');
  const existingWebhooks = await listExistingWebhooks();
  
  // Delete existing webhooks for our topics
  const topicsToSetup = webhooks.map(w => w.topic);
  const webhooksToDelete = existingWebhooks.filter((wh: any) => 
    topicsToSetup.includes(wh.topic) && wh.address.includes(WEBHOOK_BASE_URL)
  );

  if (webhooksToDelete.length > 0) {
    console.log('🗑️ Removing old webhooks...');
    for (const webhook of webhooksToDelete) {
      await deleteWebhook(webhook.id);
    }
  }

  // Create new webhooks
  console.log('\n📝 Creating new webhooks...');
  let successCount = 0;

  for (const webhook of webhooks) {
    const success = await setupShopifyWebhook(webhook);
    if (success) successCount++;
    
    // Add delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log(`\n🎉 Webhook setup completed!`);
  console.log(`✅ ${successCount} of ${webhooks.length} webhooks created successfully`);

  if (successCount === webhooks.length) {
    console.log('\n📖 Next steps:');
    console.log('1. Create a product in your Shopify store');
    console.log('2. Check your MeiliSearch index for the new product');
    console.log('3. Update a product and verify it syncs');
  }
}

// Run if called directly
if (require.main === module) {
  setupShopifyWebhooks();
}

export { setupShopifyWebhooks };