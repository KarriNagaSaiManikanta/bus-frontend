import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Bus from "../pages/Bus";
import BusDetails from "../pages/BusDetails";
import AddBus from "../pages/AddBus";
import EditBus from "../pages/EditBus";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import Favorites from "../pages/Favorites";
import ProtectedRoute from "./ProtectedRoute";
import SearchResults from "../pages/SearchResults";
import SeatBooking from "../pages/SeatBooking";
import MyBookings from "../pages/MyBookings";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/buses"
        element={<ProtectedRoute><Bus /></ProtectedRoute>}
      />

      <Route
        path="/buses/:id"
        element={<BusDetails />}
      />

      <Route
        path="/add-bus"
        element={<AddBus />}
      />

      <Route
        path="/edit-bus/:id"
        element={
          <ProtectedRoute>
            <EditBus />
          </ProtectedRoute>
        }
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/logout"
        element={<Logout />}
      />

      <Route
        path="/favorites"
        element={<ProtectedRoute><Favorites /></ProtectedRoute>}
      />




      <Route
path="/search"
element={<ProtectedRoute><SearchResults/></ProtectedRoute>}
/>

<Route
path="/booking/:id"
element={<SeatBooking/>}
/>

<Route
path="/my-bookings"
element={<ProtectedRoute><MyBookings/></ProtectedRoute>}
/>

<Route
path="/profile"
element={<Profile/>}
/>

<Route
path="*"
element={<NotFound/>}
/>
<Route path="/search-results" element={<SearchResults/>} />
 <Route path="/seat-booking" element={<SeatBooking/>} />
    </Routes>
  );
}

export default AppRoutes;