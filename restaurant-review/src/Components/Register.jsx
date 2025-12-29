
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Service/api";
import "./Register.css"; 

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      await api.post("/users/register", { email, password });

      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      if (err.response && err.response.status === 500) {
        setError("Email already exists or server error");
      } else {
        setError("Cannot connect to server");
      }
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Register</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}

export default Register;
