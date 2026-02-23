import { useState, useEffect } from "react";
import "../styles/AuthForm.css";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const auth = localStorage.getItem("isAuth");
    if (auth === "true") setIsAuth(true);
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(signupData));
    localStorage.setItem("isAuth", "true");
    setIsAuth(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === loginData.email &&
      savedUser.password === loginData.password
    ) {
      localStorage.setItem("isAuth", "true");
      setIsAuth(true);
    } else {
      alert("Invalid credentials");
    }
  };

  const logout = () => {
    localStorage.setItem("isAuth", "false");
    setIsAuth(false);
  };

  if (isAuth) {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
      <div className="auth-container">
        <div className="auth-box">
          <div className="form">
            <h2>Hello, {user.username || user.email}</h2>
            <button onClick={logout}>Log out</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className={`auth-box ${isLogin ? "" : "active"}`}>

        <form className="form login" onSubmit={handleLogin}>
          <h2>Welcome Back</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />

          <button type="submit">Log In</button>

          <p onClick={() => setIsLogin(false)}>
            Don’t have an account? <span>Sign up</span>
          </p>
        </form>

        <form className="form signup" onSubmit={handleSignup}>
          <h2>Create Account</h2>

          <input
            type="text"
            placeholder="Username"
            onChange={(e) =>
              setSignupData({ ...signupData, username: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setSignupData({ ...signupData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setSignupData({ ...signupData, password: e.target.value })
            }
          />

          <button type="submit">Sign Up</button>

          <p onClick={() => setIsLogin(true)}>
            Already have an account? <span>Log in</span>
          </p>
        </form>

      </div>
    </div>
  );
}