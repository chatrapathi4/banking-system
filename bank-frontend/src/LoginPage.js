import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./App.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    axios.get("http://127.0.0.1:8000/api/customers/")
      .then(res => {
        const user = res.data.find(
          c => c.email === email && c.phone === phone
        );
        if (user) {
          localStorage.setItem("customer", JSON.stringify(user));
          navigate("/home");
        } else {
          setError("Invalid credentials");
        }
      })
      .catch(() => setError("Login failed"));
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f0f2f5"
    }}>
      <div style={{
        background: "#fff",
        padding: "32px 28px",
        borderRadius: "8px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        minWidth: "320px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "24px", color: "#0f3d91" }}>Customer Login</h2>
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ marginBottom: "16px" }}
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
            style={{ marginBottom: "20px" }}
          />
          <button type="submit" style={{
            width: "100%",
            padding: "10px",
            background: "#0f3d91",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer"
          }}>
            Login
          </button>
        </form>
        {error && <p style={{ color: "red", marginTop: "16px", textAlign: "center" }}>{error}</p>}
      </div>
    </div>
  );
}

export default LoginPage;