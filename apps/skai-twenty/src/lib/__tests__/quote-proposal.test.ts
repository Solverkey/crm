import { describe, expect, it } from 'vitest';

import { isValidToken, newProposalToken, proposalPdfUrl, proposalUrl } from 'src/lib/quote-proposal';

describe('quote proposal links', () => {
  it('builds the page and PDF links', () => {
    const token = '7db53c4653544ca193928c74e7d16ac1';
    expect(proposalUrl('q1', token)).toBe(`https://presupuesto-pdf-production.up.railway.app/p/q1?t=${token}`);
    expect(proposalPdfUrl('q1', token)).toBe(`https://presupuesto-pdf-production.up.railway.app/p/q1.pdf?t=${token}`);
  });

  it('creates 32-hex tokens from 16 random bytes', () => {
    const token = newProposalToken((bytes) => bytes.fill(171));
    expect(token).toBe('ab'.repeat(16));
    expect(isValidToken(token)).toBe(true);
  });

  it('rejects missing or malformed tokens', () => {
    expect(isValidToken(undefined)).toBe(false);
    expect(isValidToken('')).toBe(false);
    expect(isValidToken('XYZ')).toBe(false);
    expect(isValidToken('7DB53C4653544CA193928C74E7D16AC1')).toBe(false);
  });
});
