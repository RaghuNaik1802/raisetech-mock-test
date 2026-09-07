import { useState } from "react";


/*
=====================================================
CURRENT MOCK TEST ID
=====================================================
*/

const EXAM_ID = "mock-test-1";


function StudentLogin({
  onLogin
}) {


  /*
  =====================================================
  STEP
  =====================================================
  */

  const [step, setStep] =
    useState("login");


  /*
  =====================================================
  STUDENT DETAILS
  =====================================================
  */

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [mobile, setMobile] =
    useState("");


  /*
  =====================================================
  OTP
  =====================================================
  */

  const [otp, setOtp] =
    useState("");

  const [generatedOtp, setGeneratedOtp] =
    useState("");


  /*
  =====================================================
  MESSAGES
  =====================================================
  */

  const [error, setError] =
    useState("");

  const [message, setMessage] =
    useState("");


  /*
  =====================================================
  CHECK EMAIL FORMAT
  =====================================================
  */

  function isValidEmail(
    emailAddress
  ) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      .test(emailAddress);

  }


  /*
  =====================================================
  GET USED EMAILS
  =====================================================
  */

  function getUsedAttempts() {

    try {

      const savedAttempts =
        localStorage.getItem(
          "raisetech_attempts"
        );


      if (!savedAttempts) {

        return [];

      }


      const attempts =
        JSON.parse(
          savedAttempts
        );


      return Array.isArray(attempts)
        ? attempts
        : [];

    } catch (error) {

      console.error(
        "Unable to read attempt data:",
        error
      );

      return [];

    }

  }


  /*
  =====================================================
  CHECK WHETHER EMAIL ALREADY ATTEMPTED
  =====================================================
  */

  function hasAlreadyAttempted(
    emailAddress
  ) {

    const attempts =
      getUsedAttempts();


    return attempts.some(
      attempt =>

        attempt.examId === EXAM_ID &&

        attempt.email.toLowerCase() ===
          emailAddress.toLowerCase()

    );

  }


  /*
  =====================================================
  SEND OTP
  =====================================================
  */

  function handleSendOTP(
    event
  ) {

    event.preventDefault();


    setError("");

    setMessage("");


    /*
    ================================================
    USERNAME VALIDATION
    ================================================
    */

    if (
      !username.trim()
    ) {

      setError(
        "Please enter your username."
      );

      return;

    }


    /*
    ================================================
    EMAIL VALIDATION
    ================================================
    */

    const cleanEmail =
      email.trim().toLowerCase();


    if (
      !cleanEmail
    ) {

      setError(
        "Please enter your email address."
      );

      return;

    }


    if (
      !isValidEmail(
        cleanEmail
      )
    ) {

      setError(
        "Please enter a valid email address."
      );

      return;

    }


    /*
    ================================================
    MOBILE VALIDATION
    ================================================
    */

    const cleanMobile =
      mobile.replace(
        /\D/g,
        ""
      );


    if (
      cleanMobile.length !== 10
    ) {

      setError(
        "Please enter a valid 10-digit mobile number."
      );

      return;

    }


    /*
    ================================================
    CHECK PREVIOUS ATTEMPT
    ================================================
    */

    if (
      hasAlreadyAttempted(
        cleanEmail
      )
    ) {

      setError(
        "This email has already completed this mock test. You cannot attempt this test again."
      );

      return;

    }


    /*
    ================================================
    GENERATE OTP
    ================================================
    */

    const newOtp =
      String(
        Math.floor(
          100000 +
          Math.random() * 900000
        )
      );


    setGeneratedOtp(
      newOtp
    );


    /*
    ================================================
    CLEAR OLD OTP
    ================================================
    */

    setOtp("");


    /*
    ================================================
    OPEN OTP SCREEN
    ================================================
    */

    setStep(
      "otp"
    );


    /*
    ================================================
    DEVELOPMENT MESSAGE
    ================================================
    */

    setMessage(
      `Development OTP: ${newOtp}`
    );


    console.log(
      "Development OTP:",
      newOtp
    );

  }


  /*
  =====================================================
  VERIFY OTP
  =====================================================
  */

  function handleVerifyOTP(
    event
  ) {

    event.preventDefault();


    setError("");


    /*
    ================================================
    OTP EMPTY
    ================================================
    */

    if (
      !otp.trim()
    ) {

      setError(
        "Please enter the OTP."
      );

      return;

    }


    /*
    ================================================
    OTP LENGTH
    ================================================
    */

    if (
      otp.length !== 6
    ) {

      setError(
        "OTP must contain 6 digits."
      );

      return;

    }


    /*
    ================================================
    OTP CHECK
    ================================================
    */

    if (
      otp !== generatedOtp
    ) {

      setError(
        "Invalid OTP. Please enter the correct OTP."
      );

      return;

    }


    /*
    ================================================
    EMAIL CHECK AGAIN
    ================================================
    
    This second check is important.

    It prevents an attempt if the email was
    registered while the OTP screen was open.
    
    ================================================
    */

    const cleanEmail =
      email.trim().toLowerCase();


    if (
      hasAlreadyAttempted(
        cleanEmail
      )
    ) {

      setError(
        "This email has already completed this mock test."
      );

      return;

    }


    /*
    ================================================
    OTP VERIFIED
    ================================================
    */

    const loginDetails = {

      username:
        username.trim(),

      email:
        cleanEmail,

      mobile:
        mobile.replace(
          /\D/g,
          ""
        ),

      otpVerified:
        true

    };


    console.log(
      "Student OTP verified:",
      loginDetails
    );


    /*
    ================================================
    SEND DATA TO APP
    ================================================
    */

    if (onLogin) {

      onLogin(
        loginDetails
      );

    }

  }


  /*
  =====================================================
  RESEND OTP
  =====================================================
  */

  function handleResendOTP() {

    setOtp("");

    setError("");

    setMessage("");


    /*
    ================================================
    CHECK EMAIL AGAIN
    ================================================
    */

    const cleanEmail =
      email.trim().toLowerCase();


    if (
      hasAlreadyAttempted(
        cleanEmail
      )
    ) {

      setError(
        "This email has already completed this mock test."
      );

      return;

    }


    /*
    ================================================
    GENERATE NEW OTP
    ================================================
    */

    const newOtp =
      String(
        Math.floor(
          100000 +
          Math.random() * 900000
        )
      );


    setGeneratedOtp(
      newOtp
    );


    setMessage(
      `Development OTP: ${newOtp}`
    );


    console.log(
      "New Development OTP:",
      newOtp
    );

  }


  /*
  =====================================================
  BACK
  =====================================================
  */

  function handleBack() {

    setStep(
      "login"
    );

    setOtp("");

    setError("");

    setMessage("");

  }


  /*
  =====================================================
  LOGIN SCREEN
  =====================================================
  */

  if (
    step === "login"
  ) {

    return (

      <div className="student-login-page">


        <div className="student-login-card">


          {/* =========================================
              BRAND
          ========================================= */}

          <div className="student-login-brand">


            <div className="student-login-logo">

              RT

            </div>


            <h1>

              RaiseTech

            </h1>


            <p>

              Online Mock Test

            </p>


          </div>


          {/* =========================================
              TITLE
          ========================================= */}

          <div className="student-login-title">


            <h2>

              Student Login

            </h2>


            <p>

              Login using your username,
              email and mobile number.

            </p>


          </div>


          {/* =========================================
              FORM
          ========================================= */}

          <form
            onSubmit={
              handleSendOTP
            }
          >


            {/* =======================================
                USERNAME
            ======================================= */}

            <div className="student-login-form-group">


              <label
                htmlFor="studentUsername"
              >

                Username

              </label>


              <input

                id="studentUsername"

                type="text"

                value={
                  username
                }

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


            {/* =======================================
                EMAIL
            ======================================= */}

            <div className="student-login-form-group">


              <label
                htmlFor="studentEmail"
              >

                Email Address

              </label>


              <input

                id="studentEmail"

                type="email"

                value={
                  email
                }

                onChange={(event) =>
                  setEmail(
                    event.target.value
                  )
                }

                placeholder="Enter email address"

                autoComplete="email"

                required

              />


            </div>


            {/* =======================================
                MOBILE
            ======================================= */}

            <div className="student-login-form-group">


              <label
                htmlFor="studentMobile"
              >

                Mobile Number

              </label>


              <div className="mobile-input-wrapper">


                <span className="country-code">

                  +91

                </span>


                <input

                  id="studentMobile"

                  type="tel"

                  value={
                    mobile
                  }

                  onChange={(event) =>
                    setMobile(
                      event.target.value
                        .replace(
                          /\D/g,
                          ""
                        )
                        .slice(
                          0,
                          10
                        )
                    )
                  }

                  placeholder="Enter 10-digit mobile number"

                  maxLength="10"

                  autoComplete="tel"

                  required

                />


              </div>


            </div>


            {/* =======================================
                ERROR
            ======================================= */}

            {error && (

              <div className="student-login-error">

                {error}

              </div>

            )}


            {/* =======================================
                SEND OTP
            ======================================= */}

            <button

              type="submit"

              className="student-login-button"

            >

              Send OTP

            </button>


          </form>


          {/* =========================================
              FOOTER
          ========================================= */}

          <div className="student-login-footer">

            OTP verification is required
            before starting the mock test.

            <br />

            One email can attempt this test only once.

          </div>


        </div>


      </div>

    );

  }


  /*
  =====================================================
  OTP SCREEN
  =====================================================
  */

  return (

    <div className="student-login-page">


      <div className="student-login-card">


        {/* =========================================
            BRAND
        ========================================= */}

        <div className="student-login-brand">


          <div className="student-login-logo">

            RT

          </div>


          <h1>

            RaiseTech

          </h1>


          <p>

            Online Mock Test

          </p>


        </div>


        {/* =========================================
            OTP TITLE
        ========================================= */}

        <div className="student-login-title">


          <h2>

            Verify OTP

          </h2>


          <p>

            OTP verification for

            <br />

            <strong>

              {email}

            </strong>

            <br />

            <strong>

              +91 {mobile}

            </strong>

          </p>


        </div>


        {/* =========================================
            FORM
        ========================================= */}

        <form
          onSubmit={
            handleVerifyOTP
          }
        >


          <div className="student-login-form-group">


            <label
              htmlFor="studentOtp"
            >

              Enter OTP

            </label>


            <input

              id="studentOtp"

              type="text"

              value={
                otp
              }

              onChange={(event) =>
                setOtp(
                  event.target.value
                    .replace(
                      /\D/g,
                      ""
                    )
                    .slice(
                      0,
                      6
                    )
                )
              }

              placeholder="Enter 6-digit OTP"

              maxLength="6"

              inputMode="numeric"

              autoComplete="one-time-code"

              autoFocus

              required

            />


          </div>


          {/* =======================================
              DEVELOPMENT OTP
          ======================================= */}

          {message && (

            <div className="development-otp-message">

              {message}

            </div>

          )}


          {/* =======================================
              ERROR
          ======================================= */}

          {error && (

            <div className="student-login-error">

              {error}

            </div>

          )}


          {/* =======================================
              VERIFY
          ======================================= */}

          <button

            type="submit"

            className="student-login-button"

          >

            Verify OTP

          </button>


        </form>


        {/* =========================================
            ACTIONS
        ========================================= */}

        <div className="otp-actions">


          <button

            type="button"

            onClick={
              handleResendOTP
            }

          >

            Resend OTP

          </button>


          <button

            type="button"

            onClick={
              handleBack
            }

          >

            Change Details

          </button>


        </div>


        {/* =========================================
            FOOTER
        ========================================= */}

        <div className="student-login-footer">

          Your mock test will open only
          after successful OTP verification.

          <br />

          One email can attempt this test only once.

        </div>


      </div>


    </div>

  );

}


export default StudentLogin;