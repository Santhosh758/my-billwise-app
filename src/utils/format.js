export const calculateSubtotal = (items) => {
  return items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
};

export const calculateTax = (subtotal, taxRate) => {
  return (subtotal * taxRate) / 100;
};

export const formatCurrency = (amount, currency = 'USD') => {
  const symbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹'
  };
  
  return `${symbols[currency] || '$'}${amount.toFixed(2)}`;
};