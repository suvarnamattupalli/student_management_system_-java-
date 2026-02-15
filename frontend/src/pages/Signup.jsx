import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../services/AuthService";

const Signup = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  try {
    const response = await signup(name, email, password);

    console.log("Server Response:", response);

    if (response === "Email already Exists") {
      setError(response);
    } 
    else if (response === "Faculty Registered Successfully") {
      setSuccess("Account created! You can login now.");
      setTimeout(() => navigate("/login"), 1500);
    } 
    else {
      setError("Unexpected response from server");
    }

  } catch (err) {
    setError("Signup failed");
  }
};

  return (
    <div className="container mt-5">
      <div className="card col-md-4 mx-auto shadow p-4">
        <h3 className="text-center mb-4">Faculty Signup</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSignup}>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            pattern="^[A-Za-z0-9._%+-]+@gmail\.com$"
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn btn-success w-100">
            Sign Up
          </button>

        </form>
        <p className="text-center">
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
