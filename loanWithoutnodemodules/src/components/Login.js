// import React, { useState } from "react";
// import { loginUser } from "../services/Api";
// import { useNavigate } from "react-router-dom";

// export default function Login({ setToken }) {
//   const [name, setName] = useState("");
//   const [adhaar_number, setAdhaarNumber] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate(); // 👈 Add this

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = await loginUser({ name, adhaar_number, password });
//     if (data.access_token) {
//       setToken(data.access_token);
//       navigate("/dashboard"); // 👈 Redirect after login
//     } else {
//       alert(data.error || "Login failed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Login</h2>
//       <input
//         placeholder="Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <input
//         placeholder="Aadhaar Number"
//         value={adhaar_number}
//         onChange={(e) => setAdhaarNumber(e.target.value)}
//       />
//       <input
//         placeholder="Password"
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button type="submit">Login</button>
//     </form>
//   );
// }


import React, { useState } from "react";
import { loginUser } from "../services/Api";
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

export default function Login({ setToken }) {
  const [name, setName] = useState("");
  const [adhaar_number, setAdhaarNumber] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await loginUser({ name, adhaar_number, password });
    if (data.access_token) {
      setToken(data.access_token);
      navigate("/dashboard");
    } else {
      alert(data.error || "Login failed");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f0f2f5"
    >
      <Card sx={{ width: 400, padding: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom align="center">
            Login to Your Account
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Name"
              fullWidth
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              label="Aadhaar Number"
              fullWidth
              margin="normal"
              value={adhaar_number}
              onChange={(e) => setAdhaarNumber(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              Login
            </Button>
          </form>
          <Typography align="center" sx={{ mt: 2 }}>
            Don't have an account?{" "}
            <Link component="button" onClick={() => navigate("/register")}>
              Register
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

