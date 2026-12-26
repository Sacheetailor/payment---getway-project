import env from './env.js';

const isConfigured =
  Boolean(env.paypal.clientId) &&
  Boolean(env.paypal.clientSecret) &&
  !env.paypal.clientId.startsWith('YOUR_') &&
  !env.paypal.clientSecret.startsWith('YOUR_');

export const paypalConfig = {
  mode: env.paypal.mode,
  clientId: env.paypal.clientId,
  clientSecret: env.paypal.clientSecret,
  webhookId: env.paypal.webhookId,
  receivingAccount: env.paypal.receivingAccount,
  apiBase: env.paypal.apiBase,
  // Only a real Client ID is public. Never send a placeholder to the SDK.
  publicClientId: isConfigured ? env.paypal.clientId : '',
};

export default paypalConfig;
