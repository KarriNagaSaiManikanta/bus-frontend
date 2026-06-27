export function calculateTotal(
  price,
  seats
) {
  return price * seats.length;
}

export function formatPrice(
  price
) {
  return `₹${price}`;
}

export function formatRoute(
  from,
  to
) {
  return `${from} → ${to}`;
}

export function getAvailableSeats(
  total,
  booked
) {
  return total - booked;
}