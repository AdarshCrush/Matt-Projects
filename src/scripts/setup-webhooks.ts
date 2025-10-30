// scripts/setup-webhooks.ts
async function setupShopifyWebhooks() {
  const webhooks = [
    {
      topic: 'products/create',
      address: 'https://dark-rules-stop.loca.lt/api/shopify/webhooks',
      format: 'json'
    },
    {
      topic: 'products/update', 
      address: 'https://dark-rules-stop.loca.lt/api/shopify/webhooks',
      format: 'json'
    },
    {
      topic: 'products/delete',
      address: 'https://dark-rules-stop.loca.lt/api/shopify/webhooks',
      format: 'json'
    }
  ];

  for (const webhook of webhooks) {
    const response = await fetch(
      `https://${process.env.SHOPIFY_STORE_URL}/admin/api/2024-01/webhooks.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': process.env.SHOPIFY_ACCESS_TOKEN!,
        },
        body: JSON.stringify({ webhook }),
      }
    );

    if (response.ok) {
      console.log(`✅ Webhook created: ${webhook.topic}`);
    } else {
      console.error(`❌ Failed to create webhook: ${webhook.topic}`);
    }
  }
}