const rupeeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(value) {
  return rupeeFormatter.format(value);
}

export function formatHotelCode(id) {
  return `HTL-${String(id).padStart(4, "0")}`;
}
