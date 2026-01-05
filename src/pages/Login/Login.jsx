import React, { useState } from "react";
import "./Login.css";
import logo from "../../assets/Netflix_Logo_RGB.png";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (signState === "Sign In") {
        await login(email, password);
        setMessage("Login successful");
      } else {
        await signup(email, password);
        setMessage("Signup successful");
      }

      // Navigate after successful login/signup
      navigate("/home");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="login">
      <div className="login-bg">
        <img src={logo} alt="Netflix" className="login-logo" />
      </div>

      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h1>{signState}</h1>

          {message && <p className="login-message">{message}</p>}

          {signState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            {signState === "Sign In" ? "Sign In" : "Sign Up"}
          </button>

          {signState === "Sign In" ? (
            <p className="login-signup">
              New to Netflix?
              <span onClick={() => setSignState("Sign Up")}> Sign up now</span>
            </p>
          ) : (
            <p className="login-signup">
              Already have an account?
              <span onClick={() => setSignState("Sign In")}> Sign in now</span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
