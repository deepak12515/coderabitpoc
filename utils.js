function calculateDiscount(price, code) {
    if (!price || isNaN(price)) throw new Error('price must be a valid number');
  
    // Intentional bug: VIP returns 1.5 * price (150%) instead of 0.15 * price (15%)
    if (code === 'VIP') return price * 1.5;
  
    if (code === 'NEW') return 20;
  
    return 0;
  }
  
  module.exports = { calculateDiscount };
  