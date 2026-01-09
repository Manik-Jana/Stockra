import React, { useState } from "react";
import axios from "axios";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Disable button logic
  const isDisabled = isLogin
    ? !email || !password
    : !name || !email || !password;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isDisabled || loading) return;

    setLoading(true);
    setError("");

    try {
      const url = isLogin
        ? "http://localhost:3002/api/auth/login"
        : "http://localhost:3002/api/auth/signup";

      const payload = isLogin
        ? { email, password }
        : { name, email, password };

      const res = await axios.post(url, payload);

      // Save JWT
      localStorage.setItem("authToken", res.data.token);

      // Redirect to second app
      window.location.href = "http://localhost:3001";
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (isLogin ? "Login failed" : "Signup failed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2>{isLogin ? "Login" : "Create Account"}</h2>

        {error && <p style={styles.error}>{error}</p>}

        {/* Name only for signup */}
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
        )}

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button
          type="submit"
          disabled={isDisabled || loading}
          style={{
            ...styles.button,
            opacity: isDisabled || loading ? 0.6 : 1,
            cursor:
              isDisabled || loading ? "not-allowed" : "pointer",
          }}
        >
          {loading
            ? "Please wait..."
            : isLogin
            ? "Login"
            : "Sign Up"}
        </button>

        <p style={styles.switchText}>
          {isLogin ? "New user?" : "Already have an account?"}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            style={styles.switchBtn}
          >
            {isLogin ? " Sign up" : " Login"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Auth;


// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "#f5f5f5",
//   },
//   card: {
//     width: "360px",
//     padding: "32px",
//     background: "#fff",
//     borderRadius: "8px",
//     boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     marginBottom: "12px",
//     fontSize: "14px",
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     background: "#387ed1", // Zerodha blue
//     color: "#fff",
//     border: "none",
//     fontSize: "15px",
//   },
//   error: {
//     color: "#d32f2f",
//     fontSize: "13px",
//     marginBottom: "10px",
//   },
//   switchText: {
//     marginTop: "16px",
//     fontSize: "14px",
//     textAlign: "center",
//   },
//   switchBtn: {
//     color: "#387ed1",
//     cursor: "pointer",
//     fontWeight: 500,
//   },
// };


const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5", // Light grey background to make the white card pop
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.05)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
    animation: "fadeIn 0.6s ease-out",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    margin: "10px 0",
    border: "1px solid #e1e1e1",
    borderRadius: "8px",
    fontSize: "16px",
    transition: "all 0.3s ease",
    outline: "none",
    boxSizing: "border-box",
    // Focus effect added via inline hover/focus logic or global CSS
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#000000", // Sleek black button on white card
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "600",
    transition: "transform 0.2s ease, background-color 0.2s ease",
  },
  error: {
    color: "#ff4d4f",
    fontSize: "14px",
    marginBottom: "10px",
  },
  switchText: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#666",
  },
  switchBtn: {
    color: "#007bff",
    cursor: "pointer",
    fontWeight: "600",
    marginLeft: "5px",
    textDecoration: "underline",
  },
};