import React, { useState } from "react";
import { useAuthService } from "../../hooks/useAuth";
import { LoginRequest } from "../../api/models";
import styles from "./Login.module.scss";
import Swal from "sweetalert2";

export const Login: React.FC = () => {
  const [credentials, setCredentials] = useState<LoginRequest>({
    email: "",
    password: "",
  });
  const { login, loading } = useAuthService();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!credentials.email || !credentials.password) {
      Swal.fire({
        icon: "warning",
        title: "Validation Error",
        text: "Please enter both email and password",
      });
      return;
    }

    try {
      await login(credentials);
    } catch (error: any) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <h2 className={styles.title}>Sales Call Login</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email || ""}
              onChange={handleChange}
              className={styles.input}
              placeholder="Enter your email"
              disabled={loading}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password || ""}
              onChange={handleChange}
              className={styles.input}
              placeholder="Enter your password"
              disabled={loading}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};
