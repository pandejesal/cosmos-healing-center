import { describe, expect, it } from 'vitest';
import {
  WHATSAPP_NUMBER,
  buildFormEnquiry,
  buildGeneralEnquiry,
  buildProductEnquiry,
  buildServiceEnquiry,
  buildTopicEnquiry,
  buildWhatsAppUrl,
} from './whatsapp';

describe('buildWhatsAppUrl', () => {
  it('always targets the configured number and encodes the message', () => {
    const url = buildWhatsAppUrl('Hello Swati');

    expect(WHATSAPP_NUMBER).toBe('919427712739');
    expect(url).toBe('https://wa.me/919427712739?text=Hello%20Swati');
  });

  it('escapes reserved characters and non-ASCII text', () => {
    const url = buildWhatsAppUrl('Love & connection? Yes + calm — नमस्ते');

    expect(url).toContain('Love%20%26%20connection%3F%20Yes%20%2B%20calm');
    expect(url).toContain('%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87');
  });

  it('trims surrounding whitespace', () => {
    expect(buildWhatsAppUrl('  Hello  ')).toBe(
      'https://wa.me/919427712739?text=Hello',
    );
  });
});

describe('enquiry message builders', () => {
  it('names the product in a product enquiry', () => {
    const message = buildProductEnquiry('Clarity Bracelet');

    expect(message).toContain('Clarity Bracelet');
    expect(message).toContain('sizing and availability');
  });

  it('names the service in a service enquiry', () => {
    expect(buildServiceEnquiry('Reiki & Crystal Healing')).toContain(
      'Reiki & Crystal Healing',
    );
  });

  it('composes a form message with all three fields', () => {
    const message = buildFormEnquiry({
      name: 'Asha',
      interest: 'Healing session',
      message: 'I would like to talk.',
    });

    expect(message).toContain('Asha');
    expect(message).toContain('Healing session');
    expect(message).toContain('I would like to talk.');

    const url = buildWhatsAppUrl(message);
    expect(url).toContain('%0A%0A');
  });

  it('builds a general enquiry', () => {
    expect(buildGeneralEnquiry()).toContain('Cosmos Healing Center');
  });

  it('builds a topic enquiry with the topic named', () => {
    expect(buildTopicEnquiry('Access Bars')).toContain('Access Bars');
  });
});
