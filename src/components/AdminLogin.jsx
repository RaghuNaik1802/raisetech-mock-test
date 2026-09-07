import { useState } from "react";


function AdminLogin({
  onLogin
}) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);


  function handleSubmit(event) {

    event.preventDefault();

    setError("");


    /*
    ================================================
    ADMIN CREDENTIALS
    ================================================
    */

    const ADMIN_USERNAME = "admin";

    const ADMIN_PASSWORD = "raisetech123";


    /*
    ================================================
    VALIDATE LOGIN
    ================================================
    */

    if (
      username.trim() ===
        ADMIN_USERNAME &&
      password ===
        ADMIN_PASSWORD
    ) {

      if (onLogin) {
        onLogin();
      }

      return;
    }


    setError(
      "Invalid username or password."
    );

  }


  return (

    <div className="admin-login-page">

      <div className="admin-login-card">


        {/* =========================================
            LOGO / BRAND
        ========================================= */}

        <div className="admin-login-brand">

          <div className="admin-login-logo">
            RT
          </div>

          <h1>
            RaiseTech
          </h1>

          <p>
            Mock Test Administration
          </p>

        </div>


        {/* =========================================
            TITLE
        ========================================= */}

        <div className="admin-login-title">

          <h2>
            Admin Login
          </h2>

          <p>
            Login to manage your mock tests.
          </p>

        </div>


        {/* =========================================
            FORM
        ========================================= */}

        <form
          onSubmit={handleSubmit}
        >


          {/* USERNAME */}

          <div className="login-form-group">

            <label htmlFor="adminUsername">
              Username
            </label>

            <input
              id="adminUsername"

              type="text"

              value={username}

              onChange={(event) =>
                setUsername(
                  event.target.value
                )
              }

              placeholder="Enter username"

              autoComplete="username"

              required
            />

          </div>


          {/* PASSWORD */}

          <div className="login-form-group">

            <label htmlFor="adminPassword">
              Password
            </label>


            <div className="password-input-wrapper">

              <input
                id="adminPassword"

                type={
                  showPassword
                    ? "text"
                    : "password"
                }

                value={password}

                onChange={(event) =>
                  setPassword(
                    event.target.value
                  )
                }

                placeholder="Enter password"

                autoComplete="current-password"

                required
              />


              <button
                type="button"

                className="show-password-button"

                onClick={() =>
                  setShowPassword(
                    previous =>
                      !previous
                  )
                }
              >

                {showPassword
                  ? "Hide"
                  : "Show"
                }

              </button>

            </div>

          </div>


          {/* ERROR */}

          {error && (

            <div className="admin-login-error">

              {error}

            </div>

          )}


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="admin-login-button"
          >

            Login

          </button>

        </form>


        {/* =========================================
            FOOTER
        ========================================= */}

        <div className="admin-login-footer">

          <span>
            RaiseTech Online Mock Test
          </span>

        </div>

      </div>

    </div>

  );

}


export default AdminLogin;