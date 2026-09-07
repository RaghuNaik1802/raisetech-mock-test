import { useState } from "react";


/*
=========================================================
CURRENT MOCK TEST ID
=========================================================
*/

const EXAM_ID = "mock-test-1";


function StudentDetails({
  questions = [],
  onStartTest,
  studentLoginDetails = {}
}) {


  /*
  =====================================================
  FORM DATA
  =====================================================
  */

  const [formData, setFormData] = useState({

    /*
    IMPORTANT:
    Name must NOT come from username.

    Student will enter the actual name here.
    */

    name: "",

    rollNumber: "",

    /*
    Email comes from OTP verified login.
    */

    email:
      studentLoginDetails?.email || ""

  });


  /*
  =====================================================
  ERROR
  =====================================================
  */

  const [error, setError] =
    useState("");


  /*
  =====================================================
  HANDLE INPUT
  =====================================================
  */

  function handleChange(event) {

    const {
      name,
      value
    } = event.target;


    setFormData(
      previous => ({

        ...previous,

        [name]:
          value

      })
    );


    setError("");

  }


  /*
  =====================================================
  GET SAVED ATTEMPTS
  =====================================================
  */

  function getAttempts() {

    try {

      const savedAttempts =
        localStorage.getItem(
          "raisetech_attempts"
        );


      if (!savedAttempts) {

        return [];

      }


      const parsedAttempts =
        JSON.parse(
          savedAttempts
        );


      if (
        !Array.isArray(
          parsedAttempts
        )
      ) {

        return [];

      }


      return parsedAttempts;

    } catch (error) {

      console.error(
        "Unable to read attempts:",
        error
      );

      return [];

    }

  }


  /*
  =====================================================
  CHECK EMAIL ALREADY ATTEMPTED
  =====================================================
  */

  function hasAlreadyAttempted(
    email
  ) {

    const attempts =
      getAttempts();


    return attempts.some(
      attempt => {

        const savedEmail =
          String(
            attempt?.email || ""
          )
            .trim()
            .toLowerCase();


        return (

          attempt?.examId ===
            EXAM_ID &&

          savedEmail ===
            email

        );

      }
    );

  }


  /*
  =====================================================
  START TEST
  =====================================================
  */

  function handleStartTest(
    event
  ) {

    event.preventDefault();


    setError("");


    /*
    =================================================
    QUESTIONS CHECK
    =================================================
    */

    if (
      questions.length === 0
    ) {

      setError(

        "No question paper is available. Please ask the admin to upload the PDF first."

      );

      return;

    }


    /*
    =================================================
    STUDENT NAME
    =================================================
    */

    const cleanName =
      formData.name.trim();


    if (!cleanName) {

      setError(
        "Please enter your name."
      );

      return;

    }


    /*
    =================================================
    ROLL NUMBER
    =================================================
    */

    const cleanRollNumber =
      formData.rollNumber.trim();


    if (!cleanRollNumber) {

      setError(
        "Please enter your roll number."
      );

      return;

    }


    /*
    =================================================
    EMAIL
    =================================================
    */

    const cleanEmail =
      formData.email
        .trim()
        .toLowerCase();


    if (!cleanEmail) {

      setError(
        "Please enter your email."
      );

      return;

    }


    /*
    =================================================
    EMAIL VALIDATION
    =================================================
    */

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
      !emailPattern.test(
        cleanEmail
      )
    ) {

      setError(
        "Please enter a valid email address."
      );

      return;

    }


    /*
    =================================================
    OTP VERIFICATION
    =================================================
    */

    if (
      !studentLoginDetails ||
      studentLoginDetails.otpVerified !== true
    ) {

      setError(

        "OTP verification is required before starting the mock test."

      );

      return;

    }


    /*
    =================================================
    VERIFIED EMAIL
    =================================================
    */

    const verifiedEmail =
      String(
        studentLoginDetails.email || ""
      )
        .trim()
        .toLowerCase();


    /*
    =================================================
    EMAIL MUST MATCH OTP EMAIL
    =================================================
    */

    if (
      verifiedEmail &&
      verifiedEmail !== cleanEmail
    ) {

      setError(

        "The email must match the email verified during OTP login."

      );

      return;

    }


    /*
    =================================================
    ONE EMAIL = ONE ATTEMPT
    =================================================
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
    =================================================
    CREATE STUDENT DETAILS
    =================================================
    */

    const studentDetails = {

      /*
      ACTUAL NAME entered in registration
      */

      name:
        cleanName,


      /*
      Keep username separately.
      */

      username:
        studentLoginDetails?.username || "",


      /*
      Roll number entered by student.
      */

      rollNumber:
        cleanRollNumber,


      /*
      OTP verified email.
      */

      email:
        cleanEmail,


      /*
      Mobile from OTP login.
      */

      mobile:
        studentLoginDetails?.mobile || "",


      /*
      OTP status.
      */

      otpVerified:
        true

    };


    /*
    =================================================
    CONSOLE
    =================================================
    */

    console.log(
      "===================================="
    );

    console.log(
      "STUDENT REGISTRATION"
    );

    console.log(
      "Name:",
      studentDetails.name
    );

    console.log(
      "Username:",
      studentDetails.username
    );

    console.log(
      "Roll Number:",
      studentDetails.rollNumber
    );

    console.log(
      "Email:",
      studentDetails.email
    );

    console.log(
      "Mobile:",
      studentDetails.mobile
    );

    console.log(
      "===================================="
    );


    /*
    =================================================
    SEND TO APP
    =================================================
    */

    if (onStartTest) {

      onStartTest(
        studentDetails
      );

    }

  }


  /*
  =====================================================
  UI
  =====================================================
  */

  return (

    <div className="student-details-page">


      {/* =================================================
          HEADER
      ================================================= */}

      <div className="student-details-header">

        <h2>

          Student Registration

        </h2>


        <p>

          Enter your details before starting
          the mock test.

        </p>

      </div>


      {/* =================================================
          QUESTION INFORMATION
      ================================================= */}

      <div className="test-information-card">


        {/* TOTAL */}

        <div className="information-item">

          <span>

            Total Questions

          </span>


          <strong>

            {
              questions.length
            }

          </strong>

        </div>


        {/* MCQ */}

        <div className="information-item">

          <span>

            MCQ

          </span>


          <strong>

            {
              questions.filter(
                question =>
                  question.type ===
                  "mcq"
              ).length
            }

          </strong>

        </div>


        {/* OUTPUT */}

        <div className="information-item">

          <span>

            Guess Output

          </span>


          <strong>

            {
              questions.filter(
                question =>
                  question.type ===
                  "output"
              ).length
            }

          </strong>

        </div>


        {/* CODING */}

        <div className="information-item">

          <span>

            Coding

          </span>


          <strong>

            {
              questions.filter(
                question =>
                  question.type ===
                  "coding"
              ).length
            }

          </strong>

        </div>


      </div>


      {/* =================================================
          FORM CARD
      ================================================= */}

      <div className="student-form-card">


        <form
          onSubmit={
            handleStartTest
          }
        >


          {/* =================================================
              STUDENT NAME
          ================================================= */}

          <div className="form-group">


            <label
              htmlFor="studentName"
            >

              Student Name

              <span>
                *
              </span>

            </label>


            <input

              id="studentName"

              type="text"

              name="name"

              value={
                formData.name
              }

              onChange={
                handleChange
              }

              placeholder="Enter your full name"

              autoComplete="name"

            />


          </div>


          {/* =================================================
              ROLL NUMBER
          ================================================= */}

          <div className="form-group">


            <label
              htmlFor="rollNumber"
            >

              Roll Number

              <span>
                *
              </span>

            </label>


            <input

              id="rollNumber"

              type="text"

              name="rollNumber"

              value={
                formData.rollNumber
              }

              onChange={
                handleChange
              }

              placeholder="Enter your roll number"

            />


          </div>


          {/* =================================================
              EMAIL
          ================================================= */}

          <div className="form-group">


            <label
              htmlFor="studentEmail"
            >

              Email Address

              <span>
                *
              </span>

            </label>


            <input

              id="studentEmail"

              type="email"

              name="email"

              value={
                formData.email
              }

              onChange={
                handleChange
              }

              placeholder="Enter your email"

              autoComplete="email"

            />


            {/* VERIFIED */}

            {studentLoginDetails?.otpVerified && (

              <small
                style={{
                  display: "block",
                  marginTop: "6px",
                  color: "#15803d",
                  fontWeight: "600"
                }}
              >

                ✓ Email verified by OTP

              </small>

            )}


          </div>


          {/* =================================================
              ERROR
          ================================================= */}

          {error && (

            <div className="student-form-error">

              {error}

            </div>

          )}


          {/* =================================================
              RULES
          ================================================= */}

          <div className="test-rules">


            <h4>

              Before you start

            </h4>


            <ul>


              <li>

                Make sure your internet connection
                is stable.

              </li>


              <li>

                Do not refresh or close the browser
                during the test.

              </li>


              <li>

                Your answers will be saved while
                you navigate between questions.

              </li>


              <li>

                Coding answers can be written using
                the Monaco Editor.

              </li>


              <li>

                You have only 3 allowed tab changes.

              </li>


              <li>

                On the 3rd tab change, the exam
                will be submitted automatically.

              </li>


              <li>

                One email can attempt this mock
                test only once.

              </li>


            </ul>


          </div>


          {/* =================================================
              START TEST
          ================================================= */}

          <button

            type="submit"

            className="start-test-button"

          >

            Start Test →

          </button>


        </form>


      </div>


    </div>

  );

}


export default StudentDetails;