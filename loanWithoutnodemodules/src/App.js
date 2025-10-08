import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./components/Welcome";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import "./App.css";

function App() {
  const [token, setToken] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            token ? (
              <Dashboard token={token} onLogout={() => setToken(null)} />
            ) : (
              <Login setToken={setToken} />
            )
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
