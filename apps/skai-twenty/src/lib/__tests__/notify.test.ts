import { afterEach, describe, expect, it } from 'vitest';

import { notificationRoutes } from 'src/lib/notify';
import { isMobileE164, mobileE164 } from 'src/lib/phone';

const landline = { primaryPhoneNumber: '976123456', primaryPhoneCallingCode: '+34' };
const mobile = { primaryPhoneNumber: '612345678', primaryPhoneCallingCode: '+34' };
const landlinePlusMobile = {
  ...landline,
  additionalPhones: [{ number: '699112233', callingCode: '+34' }],
};
const email = { primaryEmail: 'cliente@example.com' };

describe('mobile detection', () => {
  it('tells Spanish mobiles from landlines', () => {
    expect(isMobileE164('+34612345678')).toBe(true);
    expect(isMobileE164('+34712345678')).toBe(true);
    expect(isMobileE164('+34976123456')).toBe(false);
    expect(isMobileE164('+34876123456')).toBe(false);
    expect(isMobileE164('+33612345678')).toBe(true);
  });

  it('finds the mobile among additional phones', () => {
    expect(mobileE164(landlinePlusMobile)).toBe('+34699112233');
    expect(mobileE164(landline)).toBeUndefined();
  });
});

describe('notification routes', () => {
  afterEach(() => {
    delete process.env.SKAI_DEFAULT_CHANNEL;
  });

  it('auto: WhatsApp to the mobile when there is one', () => {
    expect(notificationRoutes({ person: { phones: landlinePlusMobile, emails: email } })).toEqual([
      { channel: 'WHATSAPP', destination: '+34699112233' },
    ]);
  });

  it('auto: email when the contact only has a landline', () => {
    expect(notificationRoutes({ person: { phones: landline, emails: email } })).toEqual([
      { channel: 'EMAIL', destination: 'cliente@example.com' },
    ]);
  });

  it('auto: email when the ticket came by email', () => {
    expect(
      notificationRoutes({ person: { phones: mobile, emails: email }, ticketChannel: 'EMAIL' }),
    ).toEqual([{ channel: 'EMAIL', destination: 'cliente@example.com' }]);
  });

  it('uses the company preference when the contact is on auto', () => {
    expect(
      notificationRoutes({
        person: { phones: mobile, emails: email, notifyChannel: 'AUTO' },
        company: { notifyChannel: 'EMAIL' },
      }),
    ).toEqual([{ channel: 'EMAIL', destination: 'cliente@example.com' }]);
  });

  it('the contact preference wins over the company', () => {
    expect(
      notificationRoutes({
        person: { phones: mobile, emails: email, notifyChannel: 'WHATSAPP' },
        company: { notifyChannel: 'EMAIL' },
      }),
    ).toEqual([{ channel: 'WHATSAPP', destination: '+34612345678' }]);
  });

  it('both: one route per channel available', () => {
    expect(
      notificationRoutes({ person: { phones: mobile, emails: email, notifyChannel: 'BOTH' } }),
    ).toHaveLength(2);
    expect(
      notificationRoutes({ person: { phones: landline, emails: email, notifyChannel: 'BOTH' } }),
    ).toEqual([{ channel: 'EMAIL', destination: 'cliente@example.com' }]);
  });

  it('falls back to the other channel when the chosen one has no destination', () => {
    expect(
      notificationRoutes({ person: { phones: landline, emails: email, notifyChannel: 'WHATSAPP' } }),
    ).toEqual([{ channel: 'EMAIL', destination: 'cliente@example.com' }]);
    expect(notificationRoutes({ person: { phones: mobile, notifyChannel: 'EMAIL' } })).toEqual([
      { channel: 'WHATSAPP', destination: '+34612345678' },
    ]);
  });

  it('no mobile and no email: no route', () => {
    expect(notificationRoutes({ person: { phones: landline } })).toEqual([]);
  });
});
