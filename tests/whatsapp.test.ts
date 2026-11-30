import assert from 'node:assert/strict';
import { test } from 'node:test';
import { packageData, WHATSAPP_NUMBER } from '../src/content/booking.ts';
import { cleanText, directChat, enquiryChat, packageChat, studioToday, validateEnquiry, type Enquiry } from '../src/lib/whatsapp.ts';

const future = '2099-03-14';
const enquiry: Enquiry = {
  name: ' Asha   थापा ', eventType: 'Wedding', date: future, package: 'Platinum',
  location: 'Patan & #2?', phone: '+977 980 123 4567', email: 'a+b@sample.test',
  message: 'Namaste 👋\r\n\r\nQuotes "yes", 50% & #?',
};

test('package drafts use all catalog inclusions and both WhatsApp destinations', () => {
  for (const plan of packageData) {
    const draft = packageChat(plan, future);
    assert.match(draft.message, new RegExp(`\\*${plan.name} - ${plan.tagline}\\*`));
    assert.ok(draft.message.includes('14 Mar 2099'));
    for (const feature of plan.includes) assert.ok(draft.message.includes(`• ${feature}`));
    assert.equal(new URL(draft.primary).pathname, `/${WHATSAPP_NUMBER}`);
    assert.equal(new URL(draft.fallback).searchParams.get('phone'), WHATSAPP_NUMBER);
    for (const link of [draft.primary, draft.fallback]) assert.equal(new URL(link).searchParams.get('text'), draft.message);
  }
  assert.match(packageChat(packageData[0], '').message, /Not decided yet/);
  assert.equal(new URL(directChat.primary).pathname, `/${WHATSAPP_NUMBER}`);
});

test('accepts punctuation and Devanagari in the encoded enquiry, with intentional line breaks intact', () => {
  const draft = enquiryChat(enquiry, 'theki.test');
  assert.equal(draft.shortened, false);
  assert.match(draft.message, /Asha थापा/);
  assert.match(draft.message, /Patan & #2\?/);
  assert.ok(draft.message.includes('Namaste 👋\n\nQuotes "yes", 50% & #?'));
  assert.match(draft.message, /Sent from theki\.test$/);
  for (const link of [draft.primary, draft.fallback]) assert.equal(new URL(link).searchParams.get('text'), draft.message);
  assert.equal(cleanText(' A\u0000   B\u0007 \n C '), 'A B C');
});

test('long messages stay below 2000 characters without splitting emoji', () => {
  const draft = enquiryChat({ ...enquiry, message: '👋क'.repeat(200) }, 'theki.test');
  assert.ok(draft.primary.length < 1900);
  assert.ok(draft.fallback.length < 1900);
  assert.ok(draft.shortened);
  assert.ok(draft.message.includes('…\n\nSent from'));
  assert.ok(!draft.message.includes('�'));
});

test('checks required values, dates in Kathmandu and optional phone and email', () => {
  assert.equal(studioToday(new Date('2026-11-29T18:30:00Z')), '2026-11-30');
  for (const field of ['name', 'location', 'eventType', 'date'] as const) assert.ok(validateEnquiry(field, ''));
  assert.ok(validateEnquiry('date', '2026-11-29', '2026-11-30'));
  assert.ok(validateEnquiry('date', '2027-02-30', '2026-11-30'));
  assert.equal(validateEnquiry('date', '2026-11-30', '2026-11-30'), '');
  assert.ok(validateEnquiry('phone', 'abc'));
  assert.ok(validateEnquiry('email', 'invalid'));
  assert.equal(validateEnquiry('email', enquiry.email), '');
  assert.equal(validateEnquiry('phone', enquiry.phone), '');
});
