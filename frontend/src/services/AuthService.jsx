import axios from "axios";

const API_URL = "http://localhost:8000/auth";

// Signup API
export const signup = async (name, email, password) => {
  const res = await axios.post(
    `${API_URL}/signup`,
    { name, email, password },
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data;
};

// Login API
export const login = async (email, password) => {
  const res = await axios.post(
    `${API_URL}/login`,
    { email, password },
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data; // should return "Login Successful" or error message
};

// Logout
export const logout = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
};
