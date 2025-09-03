import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { isEmailTaken, addUser } from "../mock/dbHelper.tsx";

export default function SignupForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState({ isAdmin: false, password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.password) {
      setError("All fields are required.");
      return;
    }

    if (isEmailTaken(formData.email)) {
      setError("Email already registered.");
      return;
    }

    if (isAdmin.isAdmin) {
      formData.role = "admin";
    }

    if (!isAdmin.password) {
      setError("Password admin is registered.");
      return;
    }

    addUser({ ...formData });
    console.log("Signup successful:", formData);
    console.log("is admin:", isAdmin);

    navigate("/login", { state: { user: formData.name } });
  };

  return (
    <Paper elevation={3} sx={{ p: 4, width: 400, mx: "auto", mt: 8 }}>
      <Typography variant="h5" mb={2}>
        Sign Up
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          value={formData.name}
          onChange={handleChange}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          fullWidth
          margin="normal"
          value={formData.email}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          margin="normal"
          value={formData.password}
          onChange={handleChange}
        />
        <FormControlLabel
          control={
            <Switch
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setIsAdmin({ ...isAdmin, isAdmin: e.target.checked })
              }
            />
          }
          label="Admin"
          value={formData.role}
        />

        {isAdmin.isAdmin && (
          <TextField
            label="Admin password"
            name="password"
            type="password"
            fullWidth
            margin="normal"
            value={isAdmin.password}
            onChange={(e) =>
              setIsAdmin({ ...isAdmin, password: e.target.value })
            }
          />
        )}
        {error && <Typography color="error">{error}</Typography>}
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Sign Up
        </Button>
        <Button
          variant="text"
          fullWidth
          sx={{ mt: 1 }}
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
        </Button>
      </Box>
    </Paper>
  );
}
