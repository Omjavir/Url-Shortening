const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

module.exports = function encodeBase62(input) {
  let num = BigInt(input);

  if (num < 0n) {
    throw new Error("Base62 cannot encode negative numbers");
  }

  if (num === 0n) return "0";

  let encoded = "";
  const base = 62n;

  while (num > 0n) {
    encoded = chars[Number(num % base)] + encoded;
    num /= base;
  }

  return encoded;
};
