import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./App.css";

function HomePage() {
  const [accounts, setAccounts] = useState([]);
  const [customer, setCustomer] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("customer");
    if (stored) {
      const cust = JSON.parse(stored);
      setCustomer(cust);
      axios.get("http://127.0.0.1:8000/api/accounts/")
        .then(res => {
          setAccounts(res.data.filter(a => a.customer === cust.id));
        });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("customer");
    setCustomer(null);
    setAccounts([]);
  };

  const handleLogin = () => {
    navigate("/login");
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
        minWidth: "340px",
        maxWidth: "95vw"
      }}>
        <h1 style={{ textAlign: "center", color: "#0f3d91", marginBottom: "24px" }}>
          Welcome to the Bank Home Page
        </h1>
        {!customer ? (
          <div style={{ textAlign: "center" }}>
            <p style={{ marginBottom: "20px" }}>Please log in to view your account.</p>
            <button
              onClick={handleLogin}
              style={{
                width: "100%",
                padding: "10px",
                background: "#0f3d91",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "pointer"
              }}
            >
              Login
            </button>
          </div>
        ) : (
          <div>
            <h2 style={{ textAlign: "center", color: "#27ae60" }}>
              Welcome, {customer.name}
            </h2>
            <button
              onClick={handleLogout}
              style={{
                width: "100%",
                padding: "10px",
                background: "#e74c3c",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "pointer",
                marginBottom: "20px",
                marginTop: "10px"
              }}
            >
              Logout
            </button>
            <h3 style={{ color: "#0f3d91", marginTop: "24px" }}>Your Accounts</h3>
            <ul style={{ marginTop: "10px" }}>
              {accounts.map(acc => (
                <li key={acc.id} style={{
                  background: "#f9f9f9",
                  margin: "8px 0",
                  padding: "10px",
                  borderRadius: "4px",
                  border: "1px solid #eee"
                }}>
                  <span style={{ fontWeight: "bold" }}>{acc.account_type}</span>
                  <span style={{ float: "right" }}>₹{acc.balance}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
