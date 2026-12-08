
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { token, role, logout } = useAuth();

  return (
    <nav className="navbar">
      <h2>MediSlot</h2>

      <div>
        {token && (
          <>
            <Link to="/book">Book Appointment</Link>

            <Link to="/my-appointments">
              My Appointments
            </Link>

            {role === "doctor" && (
              <Link to="/doctor">Doctor Panel</Link>
            )}

            <button onClick={logout}>Logout</button>
          </>
        )}

        {!token && <Link to="/">Login</Link>}
      </div>
    </nav>
  );
}

export default NavBar;
