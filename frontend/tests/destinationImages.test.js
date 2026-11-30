import assert from 'node:assert/strict';
import test from 'node:test';
import { destinations } from '../src/data/destinations.js';

const requestedDestinations = [
  'Kedarnath',
  'Badrinath',
  'Varanasi',
  'Ayodhya',
  'Tirupati',
  'Somnath Temple',
  'Thanjavur',
  'Khajuraho',
  'Mahabaleshwar',
  'Rishikesh',
  'Hampi',
  'Jaisalmer',
  'Ajanta Caves',
  'Ellora Caves',
  'Sri Lanka',
];

test('requested destinations have distinct images and attribution sources', () => {
  const selected = requestedDestinations.map((label) => {
    const destination = destinations.find((item) =>
      (item.name || item.title).toLowerCase().startsWith(label.toLowerCase())
    );
    assert.ok(destination, `Missing destination: ${label}`);
    return destination;
  });

  assert.equal(new Set(selected.map((item) => item.image)).size, selected.length);
  for (const destination of selected) {
    assert.match(destination.image, /^https:\/\/thumb\.wikimedia\.org\//);
    assert.match(destination.imageCredit, /^Photo:/);
    assert.match(destination.imageSource, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  }
});

test('every catalogue destination has a unique, credited HTTPS image', () => {
  const images = destinations.map((destination) => destination.image);

  assert.ok(destinations.length >= 84, 'Expected the complete destination catalogue');
  assert.equal(new Set(images).size, images.length, 'Destination images must not be reused');

  for (const destination of destinations) {
    assert.match(destination.image, /^https:\/\//, `${destination.name} must have an HTTPS image`);
    assert.ok(destination.imageCredit, `${destination.name} must have an image credit`);
    assert.match(
      destination.imageSource,
      /^https:\/\//,
      `${destination.name} must have a linked image source or license`
    );
  }
});
