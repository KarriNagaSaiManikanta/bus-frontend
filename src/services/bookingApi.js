import api from "./api";

// BOOK ticket
export const bookTicket = async (booking) => {
  const response = await api.post("/bookings", booking);
  return response.data;
};

// GET all bookings
export const getBookings = async () => {
  const response = await api.get("/bookings");
  return response.data;
};

// GET bookings by bus
export const getBookedSeats = async (busId) => {
  const response = await api.get("/bookings");

  return response.data
    .filter((booking) => booking.busId === busId)
    .flatMap((booking) => booking.seats);
};

// CANCEL booking
export const cancelBooking = async (id) => {
  const response = await api.delete(`/bookings/${id}`);
  return response.data;
};