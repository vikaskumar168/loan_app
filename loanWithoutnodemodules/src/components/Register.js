import React, { useState } from "react";
import { createAccount } from "../services/Api";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Link,
} from "@mui/material";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    balance: "",
    account_type: "",
    adhaar_number: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createAccount(form);
    if (res.account_number) {
      alert("Account created successfully!");
      navigate("/login");
    } else {
      setError(res.error || "Registration failed");
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f0f2f5">
      <Card sx={{ width: 400, padding: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom align="center">
            Create a New Account
          </Typography>
          <form onSubmit={handleSubmit}>
            {["name", "balance", "account_type", "adhaar_number", "password"].map((field) => (
              <TextField
                key={field}
                name={field}
                label={field.replace("_", " ").toUpperCase()}
                type={field === "password" ? "password" : "text"}
                fullWidth
                margin="normal"
                value={form[field]}
                onChange={handleChange}
              />
            ))}
            {error && <Typography color="error">{error}</Typography>}
            <Button type="submit" variant="contained" color="success" fullWidth sx={{ mt: 2 }}>
              Register
            </Button>
          </form>
          <Typography align="center" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <Link component="button" onClick={() => navigate("/login")}>
              Login
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
