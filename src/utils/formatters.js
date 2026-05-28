export const formatCurrency = (num) => {
  if (!num) return "0";

  const abs = Math.abs(num);

  if (abs >= 1000000) {
    return (
      (num / 1000000).toFixed(2) + "M"
    );
  }

  if (abs >= 1000) {
    return (
      (num / 1000).toFixed(2) + "K"
    );
  }

  return num.toFixed(2);
};