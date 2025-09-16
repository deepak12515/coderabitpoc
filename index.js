const { calculateDiscount } = require('./utils');

const price = Number(process.env.PRICE || 100);
const code = process.env.CODE || 'NONE';

const discount = calculateDiscount(price, code);
console.log(`Price: ${price}, Code: ${code}, Discount: ${discount}, Final: ${price - discount}`);
