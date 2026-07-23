import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint = isRegister
        ? "http://localhost:5000/api/auth/register"
        : "http://localhost:5000/api/auth/login";

      const body = isRegister
        ? {
            name,
            email,
            password,
            phone,
            address,
          }
        : {
            email,
            password,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Something went wrong");
        return;
      }

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      alert(
        isRegister
          ? "Account created successfully!"
          : "Login successful!"
      );

      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.error("Authentication Error:", error);

      alert(
        "Unable to connect to server. Make sure your backend is running."
      );
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}

      <div className="auth-visual">

        <div className="auth-brand">

          <Link
            to="/"
            className="logo auth-logo"
          >
            <span className="logo-icon">
              🍔
            </span>

            <span>
              Bite
              <span className="logo-highlight">
                Rush
              </span>
            </span>
          </Link>

        </div>

        <div className="auth-visual-content">

          <div className="auth-food-circle">
            🍕
          </div>

          <h1>
            Good food.
            <br />
            <span>Good mood.</span>
          </h1>

          <p>
            Your favorite meals are just
            a few clicks away.
          </p>

        </div>
        <div className="auth-floating auth-float-one">
          🍔
        </div>

        <div className="auth-floating auth-float-two">
          🍟
        </div>

        <div className="auth-floating auth-float-three">
          🥤
        </div>

        <div className="auth-visual-bottom">

          <span>
            ⭐ 4.8
          </span>

          <span>
            •
          </span>

          <span>
            10K+ happy foodies
          </span>

        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="auth-form-side">

        <div className="auth-form-container">

          {/* MOBILE LOGO */}

          <Link
            to="/"
            className="logo mobile-auth-logo"
          >

            <span className="logo-icon">
              🍔
            </span>

            Bite
            <span className="logo-highlight">
              Rush
            </span>

          </Link>


          {/* HEADING */}

          <div className="auth-heading">

            <p className="section-label">
              {isRegister
                ? "JOIN BITERUSH"
                : "WELCOME BACK"}
            </p>

            <h2>
              {isRegister
                ? "Create your account."
                : "Welcome back!"}
            </h2>

            <p>
              {isRegister
                ? "Create an account and start ordering delicious food."
                : "Login to continue your delicious journey."}
            </p>

          </div>


          {/* TOGGLE */}

          <div className="auth-toggle">

            <button
              type="button"
              className={
                !isRegister
                  ? "auth-toggle-active"
                  : ""
              }
              onClick={() => {
                setIsRegister(false);
                setName("");
                setPhone("");
                setAddress("");
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={
                isRegister
                  ? "auth-toggle-active"
                  : ""
              }
              onClick={() =>
                setIsRegister(true)
              }
            >
              Register
            </button>

          </div>


          {/* FORM */}

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* NAME */}

            {isRegister && (
              <div className="form-group">

                <label>
                  Full Name
                </label>

                <div className="input-wrapper">

                  <span>
                    👤
                  </span>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    required
                  />

                </div>

              </div>
            )}


            {/* EMAIL */}

            <div className="form-group">

              <label>
                Email Address
              </label>

              <div className="input-wrapper">

                <span>
                  ✉️
                </span>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

            </div>
            {/* PHONE */}

            {isRegister && (
              <div className="form-group">

                <label>
                  Phone Number
                </label>

                <div className="input-wrapper">

                  <span>
                    📱
                  </span>

                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    required
                  />

                </div>

              </div>
            )}


            {/* ADDRESS */}

            {isRegister && (
              <div className="form-group">

                <label>
                  Address
                </label>

                <div className="input-wrapper">

                  <span>
                    📍
                  </span>

                  <input
                    type="text"
                    placeholder="Enter your address"
                    value={address}
                    onChange={(e) =>
                      setAddress(e.target.value)
                    }
                    required
                  />

                </div>

              </div>
            )}


            {/* PASSWORD */}

            <div className="form-group">

              <label>
                Password
              </label>

              <div className="input-wrapper">

                <span>
                  🔒
                </span>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "🙈"
                    : "👁️"}
                </button>

              </div>

            </div>


            {/* REGISTER TERMS */}

            {isRegister && (
              <label className="terms-checkbox">

                <input
                  type="checkbox"
                  required
                />

                <span>
                  I agree to the Terms &
                  Conditions and Privacy Policy.
                </span>

              </label>
            )}


            {/* REMEMBER ME */}

            {!isRegister && (

              <label className="remember-me">

                <input
                  type="checkbox"
                />

                <span>
                  Remember me
                </span>

              </label>

            )}


            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="auth-submit-btn"
            >

              {isRegister
                ? "Create Account"
                : "Login to BiteRush"}

              <span>
                →
              </span>

            </button>

          </form>


          {/* DIVIDER */}

          <div className="auth-divider">

            <span>
              or continue with
            </span>

          </div>


          {/* GOOGLE BUTTON */}

          <button
            className="google-btn"
            type="button"
          >

            <span>
              G
            </span>

            Continue with Google

          </button>
          {/* SWITCH */}

          <p className="auth-switch">

            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() =>
                setIsRegister(!isRegister)
              }
            >

              {isRegister
                ? "Login"
                : "Create account"}

            </button>

          </p>


          {/* BACK HOME */}

          <Link
            to="/"
            className="back-home"
          >
            ← Back to home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;