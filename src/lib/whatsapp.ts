export const WHATSAPP_NUMBER = '919427712739';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/** Builds a wa.me deep link with a URL-encoded, trimmed pre-filled message. */
export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message.trim())}`;
}

export function buildProductEnquiry(productName: string): string {
  return `Hello Swati, I'd like to enquire about the ${productName}. Could you tell me about the current piece, sizing and availability?`;
}

export function buildServiceEnquiry(serviceName: string): string {
  return `Hello Swati, I'd like to know more about ${serviceName} at Cosmos Healing Center. Could we talk about a healing session?`;
}

export function buildGeneralEnquiry(): string {
  return "Hello Swati, I'd like to know more about Cosmos Healing Center.";
}

export function buildTopicEnquiry(topic: string): string {
  return `Hello Swati, I'd like to ask about ${topic} at Cosmos Healing Center.`;
}

export function buildFormEnquiry(input: {
  name: string;
  interest: string;
  message: string;
}): string {
  return `Hello Swati, my name is ${input.name.trim()}.\n\nI'm writing about ${input.interest}.\n\n${input.message.trim()}`;
}
