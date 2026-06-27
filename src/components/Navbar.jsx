import { Link } from "react-router-dom";

function Navbar() {
   const user = JSON.parse(
      localStorage.getItem("user")
    );

 return (
   <nav>
     <Link to="/">Home</Link>

     <Link to="/buses">
       Buses
     </Link>
     <Link to="/favorites">
       Favorites
     </Link>
     <Link to="/search">
Search
</Link>

<Link to="/my-bookings">
My Bookings
</Link>

<Link to="/profile">
Profile
</Link>

     {!user && (
        <>
          <Link to="/register">
            Register
          </Link>

          <Link to="/login">
            Login
          </Link>
        </>
      )}

       {user && (
        <Link to="/logout">
          Logout
        </Link>
      )}


   </nav>
 );
}

export default Navbar;