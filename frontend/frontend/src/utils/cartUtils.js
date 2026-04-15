export const addDecimals = (num) => {
  return (Math.round(num * 100) / 100).toFixed(2);
};

export const updateCart = (state) => {
  // 1. Items Price Calculate karna (Number mein convert karke)
  const itemsPriceRaw = state.cartItems.reduce(
    (acc, item) => acc + (Number(item.price) * (Number(item.qty) || 1)), 
    0
  );
  state.itemsPrice = addDecimals(itemsPriceRaw);

  // 2. Shipping Price Calculate karna 
  // (Yahan itemsPriceRaw use kiya hai jo ki Number hai)
  const shippingPriceRaw = itemsPriceRaw > 100 ? 0 : 10;
  state.shippingPrice = addDecimals(shippingPriceRaw);

  // 3. Tax Price Calculate karna (15% Tax)
  const taxPriceRaw = 0.15 * itemsPriceRaw;
  state.taxPrice = addDecimals(taxPriceRaw);

  // 4. Total Price Calculate karna
  const totalPriceRaw = itemsPriceRaw + shippingPriceRaw + taxPriceRaw;
  state.totalPrice = addDecimals(totalPriceRaw);

  // Sab kuch LocalStorage mein save karna
  localStorage.setItem('cart', JSON.stringify(state));

  return state;
};