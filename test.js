const assert = require('assert');
const { calculateDiscount } = require('./utils');

console.log('Running tests...');

assert.strictEqual(calculateDiscount(100, 'NEW'), 20, 'NEW code should give fixed 20 off');
assert.strictEqual(calculateDiscount(100, 'NONE'), 0, 'NONE code should give 0 discount');

// This will fail (intentional): VIP should be 15 but code gives 150
try {
  assert.strictEqual(calculateDiscount(100, 'VIP'), 15, 'VIP should give 15');
  console.log('VIP test unexpectedly passed');
} catch (err) {
  console.error('VIP test failed as expected:', err.message);
  // Exit non-zero so CI shows failure for POC
  process.exit(1);
}

console.log('All tests passed');
console.log("for a testing")
