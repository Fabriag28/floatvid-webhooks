// Receives every Shopify webhook for FloatVid.
// FloatVid stores no merchant or customer data, so after confirming that a
// message really comes from Shopify there is nothing to look up or delete.
const crypto = require('crypto');

const reply = (statusCode, message) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message }),
});

// Shopify signs each message with the app's client secret.
function isFromShopify(rawBody, signature, secret) {
  if (!signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest();
  const received = Buffer.from(signature, 'base64');
  return received.length === expected.length && crypto.timingSafeEqual(received, expected);
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return reply(405, 'Method not allowed');

  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) {
    console.error('SHOPIFY_WEBHOOK_SECRET is not set in Netlify');
    return reply(500, 'Server is not configured');
  }

  const rawBody = Buffer.from(event.body || '', event.isBase64Encoded ? 'base64' : 'utf8');
  if (!isFromShopify(rawBody, event.headers['x-shopify-hmac-sha256'], secret)) {
    return reply(401, 'Invalid signature');
  }

  // Log the topic only, never the contents (they can include personal data).
  console.log('Webhook received:', event.headers['x-shopify-topic']);
  return reply(200, 'Received. FloatVid stores no merchant or customer data.');
};
