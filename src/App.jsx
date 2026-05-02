import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Separate show/hide states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password strength checker
  const getPasswordStrength = (password) => {
    if (password.length < 6) return "Weak";
    if (
      password.match(/[A-Z]/) &&
      password.match(/[0-9]/) &&
      password.match(/[@$!%*?&]/)
    ) {
      return "Strong";
    }
    return "Medium";
  };

  // Validation
  const validate = (name, value) => {
    let error = "";

    if (name === "username" && !value.trim()) {
      error = "Username is required";
    }

    if (name === "email") {
      if (!value.trim()) {
        error = "Email is required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
      ) {
        error = "Invalid email";
      }
    }

    if (name === "password") {
      if (!value) {
        error = "Password is required";
      } else if (value.length < 6) {
        error = "Minimum 6 characters required";
      }
    }

    if (name === "confirmPassword") {
      if (!value) {
        error = "Confirm Password is required";
      } else if (value !== formData.password) {
        error = "Passwords do not match";
      }
    }

    return error;
  };

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: validate(name, value),
    });

    setSuccess("");
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      const error = validate(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Form submitted successfully!");

      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setErrors({});
    } else {
      setErrors(newErrors);
    }
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="container">
      <form className="form-box" onSubmit={handleSubmit}>
        <h2>Advanced Form Validation</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />
        {errors.username && <p>{errors.username}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p>{errors.email}</p>}

        {/* Password Input */}
        <div className="input-box">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <span
            className="icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>
        {errors.password && <p>{errors.password}</p>}

        {formData.password && (
          <span className={`strength ${passwordStrength.toLowerCase()}`}>
            Strength: {passwordStrength}
          </span>
        )}

        {/* Confirm Password Input */}
        <div className="input-box">
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <span
            className="icon"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? "🙈" : "👁"}
          </span>
        </div>
        {errors.confirmPassword && <p>{errors.confirmPassword}</p>}

        <button type="submit">Submit</button>

        {success && <h3>{success}</h3>}
      </form>
    </div>
  );
};

export default App;