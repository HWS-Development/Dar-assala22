import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import offersData, { getOfferId, getOffersLocalePath, offerPaths } from '../src/data/offersData.js';

test('the gala replaces the featured summer offer without deleting summer or direct booking', () => {
  assert.equal(offersData.featured.id, 'new-years-eve');
  assert.deepEqual(offersData.cards.map(card => card.id), ['summer-offer', 'direct-booking']);
  for (const id of [offersData.featured.id, ...offersData.cards.map(card => card.id)]) {
    assert.ok(offersData.details[id]);
    assert.ok(offerPaths[id]);
  }
});

test('equivalent offer routes survive locale switching and trailing slashes', () => {
  for (const [id, paths] of Object.entries(offerPaths)) {
    for (const locale of ['fr', 'en']) {
      assert.equal(getOfferId(paths[locale].split('/').pop()), id);
      assert.equal(getOffersLocalePath(paths.fr + '/', locale), paths[locale]);
      assert.equal(getOffersLocalePath(paths.en, locale), paths[locale]);
    }
  }
  assert.equal(getOffersLocalePath('/offers', 'en'), '/en/offers');
  assert.equal(getOffersLocalePath('/en/offers/', 'fr'), '/offers');
  assert.equal(getOffersLocalePath('/contact', 'en'), null);
  assert.equal(getOfferId('not-an-offer'), undefined);
});

test('the complete revised gala menu is available in both languages with contact-only reservations', async () => {
  const config = offersData.details['new-years-eve'];
  assert.equal(config.reservationEmail, 'reservations@riadalassalafes.com');
  assert.equal(config.reservationPhone, '+212608039658');
  for (const locale of ['fr', 'en']) {
    const copy = JSON.parse(await readFile(new URL(`../src/i18n/${locale}.json`, import.meta.url), 'utf8')).offers;
    assert.equal(copy.newYear.price, '750 MAD');
    assert.ok(copy.newYear.conditions.includes('2026'));
    assert.equal(copy.newYear.sections.length, 6);
    assert.deepEqual(copy.newYear.sections.map(group => group.items.length), [1, 3, 3, 3, 3, 3]);
    assert.ok(copy.newYear.sections[4].items.some(item => /Jawhara/.test(item.text)));
    assert.ok(copy.newYear.sections[4].items.some(item => /Pavlova/.test(item.text)));
    assert.deepEqual(copy.cards.map(card => card.id), offersData.cards.map(card => card.id));
  }
});
