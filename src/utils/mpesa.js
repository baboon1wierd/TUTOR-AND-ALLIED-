export const simulateMpesaPayment = (phone, amount) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, transactionId: `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}` });
    }, 3000);
  });
};