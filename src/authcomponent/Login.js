import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Enter valid email";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setBusy(true);
    setTimeout(() => {
      localStorage.setItem("MYAPP_TOKEN", "fake-token");
      localStorage.setItem("MYAPP_USER", JSON.stringify({ email }));
      setBusy(false);
      navigate("/dashboard");
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2 className="form-title">Login</h2>

      <div className="form-group">
        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={errors.email ? "input error" : "input"}
          placeholder="you@example.com"
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={errors.password ? "input error" : "input"}
          placeholder="Enter password"
        />
        {errors.password && <p className="error-text">{errors.password}</p>}
      </div>

      <button type="submit" disabled={busy} className="btn primary">
        {busy ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
