export function validateEmail(
  email
) {
  return /\S+@\S+\.\S+/.test(
    email
  );
}

export function validatePhone(
  phone
) {
  return /^[6-9]\d{9}$/.test(
    phone
  );
}

export function validatePassword(
  password
) {
  return password.length >= 6;
}

export function validateSeats(
  seats
) {
  return seats.length > 0;
}