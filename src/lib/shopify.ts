const STORE_URL = process.env.SHOPIFY_STORE_URL;
const ADMIN_TOKEN = process.env.SHOPIFY_ACCESS_TOKEN;
const STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_TOKEN;

// --- GET PRODUCTS (Admin REST API)
export async function getProducts() {
  const res = await fetch(`https://${STORE_URL}/admin/api/2024-10/products.json`, {
    headers: {
      "X-Shopify-Access-Token": ADMIN_TOKEN,
      "Content-Type": "application/json",
    },
  });
  const data = await res.json();
  return data.products;
}






export async function getCollections() {
  try {
    const res = await fetch(
      `https://${STORE_URL}/admin/api/2024-10/custom_collections.json`,
      {
        headers: {
          "X-Shopify-Access-Token": ADMIN_TOKEN,
          "Content-Type": "application/json",
        },
      }
    );

    if (!res.ok) {
      const text = await res.text();
      console.error("Shopify API Error:", res.status, text);
      throw new Error(`Shopify API returned ${res.status}`);
    }

    const data = await res.json();
    return data.custom_collections;
  } catch (error) {
    console.error("getCollections() failed:", error);
    throw error;
  }
}


export async function getCollectionById(collectionId: string) {
  try {
    const res = await fetch(
      `https://${STORE_URL}/admin/api/2024-10/collections/${collectionId}.json`,
      {
        headers: {
          "X-Shopify-Access-Token": ADMIN_TOKEN,
          "Content-Type": "application/json",
        },
      }
    );

    if (!res.ok) {
      const text = await res.text();
      console.error("Shopify API Error:", res.status, text);
      throw new Error(`Shopify API returned ${res.status}`);
    }

    const data = await res.json();
    return data.collection;
  } catch (error) {
    console.error("getCollectionById() failed:", error);
    throw error;
  }
}



export async function getCollectionWithProducts(collectionId: string) {
  try {
    const res = await fetch(
      `https://${STORE_URL}/admin/api/2024-10/products.json?collection_id=${collectionId}`,
      {
        headers: {
          "X-Shopify-Access-Token": ADMIN_TOKEN,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      const text = await res.text();
      console.error("Shopify API Error:", res.status, text);
      throw new Error(`Shopify API returned ${res.status}`);
    }

    const data = await res.json();
    return data.products;
  } catch (error) {
    console.error("Error fetching collection products:", error);
    throw error;
  }
}

// --- CREATE CHECKOUT (Storefront API, GraphQL)
export async function createCheckout(lineItems) {
  const res = await fetch(`https://${STORE_URL}/api/2024-10/graphql.json`, {
    method: "POST",
    headers: {
      "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        mutation checkoutCreate($lineItems: [CheckoutLineItemInput!]!) {
          checkoutCreate(input: { lineItems: $lineItems }) {
            checkout {
              id
              webUrl
              lineItems(first: 5) {
                edges {
                  node {
                    title
                    quantity
                  }
                }
              }
            }
          }
        }
      `,
      variables: { lineItems },
    }),
  });
  const data = await res.json();
  return data.data.checkoutCreate.checkout;
}




