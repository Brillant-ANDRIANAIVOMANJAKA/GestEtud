import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  Typography,
  InputAdornment,
  IconButton,
  CircularProgress,
  Alert,
  Checkbox,
  FormControlLabel,
  Link,
} from "@mui/material";
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
} from "@mui/icons-material";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const LogoIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20 0L38 32H2L20 0Z" fill="white" fillOpacity="0.9" />
  </svg>
);

export const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, isAuthenticated, loading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(username, password);
  };

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Paper
        elevation={6}
        className="flex w-full max-w-5xl min-h-[600px] rounded-2xl overflow-hidden shadow-2xl"
      >
        <div
          className="hidden md:flex w-1/2 relative flex-col justify-center px-12 text-white"
          style={{
            background: "linear-gradient(135deg,  #1FA783 0%, #1E4D8A 100%)",
          }}
        >
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>

          <div className="absolute top-8 left-8">
            <LogoIcon />
          </div>

          <div className="z-10">
            <Typography
              variant="h2"
              component="h1"
              className="font-bold mb-2 leading-tight"
            >
              Bienvenue <br /> à nouveau !
            </Typography>
            <div className="w-16 h-1 bg-white rounded mt-4 bg-opacity-50"></div>
          </div>
        </div>

        <div className="w-full md:w-1/2 bg-white p-8 md:p-16 flex flex-col justify-center">
          <div className="mb-8">
            <Typography
              variant="h4"
              component="h2"
              className="font-bold text-gray-800 mb-2"
            >
              Connexion
            </Typography>
            <Typography variant="body2" className="text-gray-400">
              Bienvenue ! Veuillez vous connecter à votre compte.
            </Typography>
          </div>

          {error && (
            <Alert severity="error" className="mb-6">
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Typography
                variant="caption"
                className="text-gray-500 font-medium ml-1 mb-1 block"
              >
                Nom d’utilisateur
              </Typography>
              <TextField
                variant="outlined"
                fullWidth
                required
                placeholder="rakoto@gmail.com"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                InputProps={{
                  style: { borderRadius: "8px", fontSize: "0.95rem" },
                }}
                size="small"
              />
            </div>

            <div>
              <Typography
                variant="caption"
                className="text-gray-500 font-medium ml-1 mb-1 block"
              >
                Mot de passe
              </Typography>
              <TextField
                variant="outlined"
                type={showPassword ? "text" : "password"}
                fullWidth
                required
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                size="small"
                InputProps={{
                  style: { borderRadius: "8px", fontSize: "0.95rem" },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? (
                          <VisibilityOffIcon fontSize="small" />
                        ) : (
                          <VisibilityIcon fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            <div className="flex items-center justify-between mt-2">
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    sx={{
                      color: "#1E4D8A",
                      "&.Mui-checked": { color: "#1E4D8A" },
                    }}
                  />
                }
                label={
                  <span className="text-xs text-gray-600 font-medium">
                    Se souvenir de moi
                  </span>
                }
              />
              <Link
                href="#"
                underline="none"
                className="text-xs text-gray-400 hover:text-purple-600"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                backgroundColor: "#1E4D8A",
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: 600,
                padding: "10px",
                borderRadius: "8px",
                boxShadow: "0 4px 14px 0 rgba(89, 77, 255, 0.39)",
                "&:hover": {
                  backgroundColor: "#2b67b4ff",
                  boxShadow: "0 6px 20px 0 rgba(89, 77, 255, 0.39)",
                },
                marginTop: 2,
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </div>
      </Paper>
    </div>
  );
};
