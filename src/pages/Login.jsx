import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { getToken } from "../utils/storage";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  if (getToken()) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (username.trim() === "" || password.trim() === "") {
      setError("Email and password are required");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (username === "sara@example.com" && password === "user123") {
      localStorage.setItem("authToken", "sample-token");
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Sara",
          email: "sara@example.com",
        })
      );

      navigate("/dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <main className="login-page">
      <section className="login-left">
        <div className="login-brand">
          <div className="brand-icon">📋</div>
          <h1>Task Manager</h1>
          <p>Sign in to open your project dashboard.</p>

          <ul>
            <li>Plan work across To Do, In Progress, and Done</li>
            <li>Track priorities and deadlines in one place</li>
            <li>Your board is saved in this browser</li>
          </ul>
        </div>
      </section>

      <section className="login-right">
        <form className="login-box" onSubmit={handleLogin}>
          <h2>Welcome back</h2>
          <p>Use your account email and password to continue.</p>

          <label>Email</label>
          <input
            type="email"
            value={username}
            placeholder="user@example.com"
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              placeholder="user123"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          <button className="signin-btn" type="submit">
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}

export default Login;