const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN
const SHOPIFY_ADMIN_ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
const WEBHOOK_BASE_URL = "https://dark-rules-stop.loca.lt";

if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_ADMIN_ACCESS_TOKEN || !WEBHOOK_BASE_URL) {
  console.error('❌ Missing environment variables');
  console.log('Please check:');
  console.log('  - SHOPIFY_STORE_URL');
  console.log('  - SHOPIFY_ACCESS_TOKEN'); 
  console.log('  - WEBHOOK_BASE_URL');
  process.exit(1);
}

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

async function deleteAllWebhooks() {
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
      console.log(`🗑️ Deleting ${data.webhooks.length} existing webhooks...`);
      
      for (const webhook of data.webhooks) {
        await fetch(
          `https://${SHOPIFY_STORE_DOMAIN}/admin/api/2024-01/webhooks/${webhook.id}.json`,
          {
            method: 'DELETE',
            headers: {
              'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN!,
            },
          }
        );
        console.log(`   Deleted: ${webhook.topic} (${webhook.id})`);
      }
    }
  } catch (error) {
    console.error('Error deleting webhooks:', error);
  }
}

async function createWebhook(webhook: any) {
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
      console.log(`   URL: ${webhook.address}`);
      console.log(`   ID: ${data.webhook.id}`);
      return true;
    } else {
      const error = await response.text();
      console.error(`❌ Failed: ${webhook.topic} - ${response.status}`);
      console.error(`   Error: ${error}`);
      return false;
    }
  } catch (error) {
    console.error(`❌ Error creating ${webhook.topic}:`, error);
    return false;
  }
}

async function fixWebhooks() {
  console.log('🔧 Fixing Shopify webhooks...\n');
  console.log(`Store: ${SHOPIFY_STORE_DOMAIN}`);
  console.log(`Webhook Base URL: ${WEBHOOK_BASE_URL}\n`);

  // Delete all existing webhooks
  await deleteAllWebhooks();

  // Create new webhooks
  console.log('\n📝 Creating new webhooks...');
  let successCount = 0;

  for (const webhook of webhooks) {
    const success = await createWebhook(webhook);
    if (success) successCount++;
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log(`\n🎉 Webhook fix completed!`);
  console.log(`✅ ${successCount} of ${webhooks.length} webhooks created`);

  if (successCount > 0) {
    console.log('\n🔧 Next steps:');
    console.log('1. Make sure your Next.js app is running on the correct port');
    console.log('2. Test the webhook URL is accessible:');
    console.log(`   curl -X HEAD ${WEBHOOK_BASE_URL}/api/shopify/webhooks`);
    console.log('3. Create a test product in Shopify');
  }
}

// Run if called directly
if (require.main === module) {
  fixWebhooks();
}