

import { useNavigate } from "react-router-dom";
import "./Welcome.css"; 

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <h1>Welcome to Restaurant Review App</h1>
      <div className="button-group">
        <button className="btn" onClick={() => navigate("/register")}>
          Register
        </button>
        <button className="btn" onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;

