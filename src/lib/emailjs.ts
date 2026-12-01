// EmailJS configuration helper
export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '',
};

export function isEmailJSConfigured(): boolean {
  return !!(emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey);
}