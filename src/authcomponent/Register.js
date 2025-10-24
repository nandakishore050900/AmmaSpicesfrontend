import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const passwordRules = /^(?=.{8,})(?=.*[0-9])(?=.*[A-Za-z]).*$/;

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name || name.trim().length < 3)
      newErrors.name = "Name must be at least 3 characters";
    if (!email) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Enter valid email";
    if (!password) newErrors.password = "Password is required";
    else if (!passwordRules.test(password))
      newErrors.password = "Use 8+ characters including letters and numbers";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setBusy(true);
    setTimeout(() => {
      localStorage.setItem("MYAPP_TOKEN", "fake-token");
      localStorage.setItem("MYAPP_USER", JSON.stringify({ name, email }));
      setBusy(false);
      navigate("/login");
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2 className="form-title">Register</h2>

      <div className="form-group">
        <label>Full Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={errors.name ? "input error" : "input"}
          placeholder="John Doe"
        />
        {errors.name && <p className="error-text">{errors.name}</p>}
      </div>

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
          placeholder="Create password"
        />
        {errors.password && <p className="error-text">{errors.password}</p>}
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={errors.confirmPassword ? "input error" : "input"}
          placeholder="Confirm password"
        />
        {errors.confirmPassword && (
          <p className="error-text">{errors.confirmPassword}</p>
        )}
      </div>

      <button type="submit" disabled={busy} className="btn primary">
        {busy ? "Creating..." : "Register"}
      </button>
    </form>
  );
}
