import { useState } from "react";

import Dashboard from "./components/Dashboard";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";

import StudentLogin from "./components/StudentLogin";
import StudentDetails from "./components/StudentDetails";

import TestScreen from "./components/TestScreen";
import SubmitScreen from "./components/SubmitScreen";


/*
=========================================================
APP
=========================================================
*/

function App() {


  /*
  =======================================================
  ADMIN LOGIN STATE
  =======================================================
  */

  const [
    isAdminLoggedIn,
    setIsAdminLoggedIn
  ] = useState(false);


  /*
  =======================================================
  STUDENT LOGIN STATE
  =======================================================
  */

  const [
    isStudentLoggedIn,
    setIsStudentLoggedIn
  ] = useState(false);


  /*
  =======================================================
  CURRENT PAGE
  =======================================================
  */

  const [
    page,
    setPage
  ] = useState("dashboard");


  /*
  =======================================================
  QUESTIONS
  =======================================================
  */

  const [
    questions,
    setQuestions
  ] = useState(() => {

    try {

      const savedQuestions =
        localStorage.getItem(
          "raisetech_questions"
        );


      if (savedQuestions) {

        const parsedQuestions =
          JSON.parse(
            savedQuestions
          );


        if (
          Array.isArray(
            parsedQuestions
          )
        ) {

          return parsedQuestions;

        }

      }


      return [];

    } catch (error) {

      console.error(
        "Error loading questions:",
        error
      );

      return [];

    }

  });


  /*
  =======================================================
  VERIFIED STUDENT LOGIN DETAILS
  =======================================================

  Contains:

  username
  email
  mobile
  otpVerified
  =======================================================
  */

  const [
    studentLoginDetails,
    setStudentLoginDetails
  ] = useState(() => {

    try {

      const savedLogin =
        localStorage.getItem(
          "raisetech_student_login"
        );


      if (savedLogin) {

        const parsedLogin =
          JSON.parse(
            savedLogin
          );


        if (
          parsedLogin &&
          typeof parsedLogin === "object"
        ) {

          return parsedLogin;

        }

      }


      return {};

    } catch (error) {

      console.error(
        "Error loading student login:",
        error
      );

      return {};

    }

  });


  /*
  =======================================================
  STUDENT DETAILS
  =======================================================

  Contains:

  name
  username
  rollNumber
  email
  mobile
  otpVerified
  =======================================================
  */

  const [
    studentDetails,
    setStudentDetails
  ] = useState(() => {

    try {

      const savedStudent =
        localStorage.getItem(
          "raisetech_student"
        );


      if (savedStudent) {

        const parsedStudent =
          JSON.parse(
            savedStudent
          );


        if (
          parsedStudent &&
          typeof parsedStudent === "object"
        ) {

          return parsedStudent;

        }

      }


      return {};

    } catch (error) {

      console.error(
        "Error loading student details:",
        error
      );

      return {};

    }

  });


  /*
  =======================================================
  TEST RESULT
  =======================================================
  */

  const [
    testResult,
    setTestResult
  ] = useState(null);


  /*
  =======================================================
  OPEN ADMIN LOGIN
  =======================================================
  */

  function openAdminLogin() {

    setPage(
      "admin"
    );

  }


  /*
  =======================================================
  OPEN STUDENT LOGIN
  =======================================================
  */

  function openStudentLogin() {

    setPage(
      "student-login"
    );

  }


  /*
  =======================================================
  ADMIN LOGIN SUCCESS
  =======================================================
  */

  function handleAdminLogin() {

    setIsAdminLoggedIn(
      true
    );


    setPage(
      "admin"
    );

  }


  /*
  =======================================================
  ADMIN LOGOUT
  =======================================================
  */

  function handleAdminLogout() {

    setIsAdminLoggedIn(
      false
    );


    setPage(
      "dashboard"
    );

  }


  /*
  =======================================================
  QUESTIONS UPLOADED
  =======================================================
  */

  function handleQuestionsUploaded(
    parsedQuestions
  ) {

    console.log(
      "Questions received by App:",
      parsedQuestions
    );


    const newQuestions =
      Array.isArray(
        parsedQuestions
      )
        ? parsedQuestions
        : [];


    /*
    ================================================
    UPDATE REACT STATE
    ================================================
    */

    setQuestions(
      newQuestions
    );


    /*
    ================================================
    SAVE QUESTIONS
    ================================================
    */

    try {

      localStorage.setItem(

        "raisetech_questions",

        JSON.stringify(
          newQuestions
        )

      );


      console.log(
        "Questions saved successfully."
      );

    } catch (error) {

      console.error(
        "Could not save questions:",
        error
      );

    }

  }


  /*
  =======================================================
  CHECK EMAIL ALREADY ATTEMPTED
  =======================================================
  */

  function checkAlreadyAttempted(
    email
  ) {

    try {

      const savedAttempts =
        localStorage.getItem(
          "raisetech_attempts"
        );


      if (!savedAttempts) {

        return false;

      }


      const attempts =
        JSON.parse(
          savedAttempts
        );


      if (
        !Array.isArray(
          attempts
        )
      ) {

        return false;

      }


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
              "mock-test-1" &&

            savedEmail ===
              email

          );

        }
      );

    } catch (error) {

      console.error(
        "Could not check attempts:",
        error
      );

      return false;

    }

  }


  /*
  =======================================================
  STUDENT LOGIN SUCCESS
  =======================================================
  */

  function handleStudentLogin(
    loginDetails
  ) {

    console.log(
      "Student login details:",
      loginDetails
    );


    /*
    ================================================
    OTP CHECK
    ================================================
    */

    if (
      loginDetails?.otpVerified !==
      true
    ) {

      alert(
        "OTP verification is required."
      );

      return;

    }


    /*
    ================================================
    EMAIL
    ================================================
    */

    const cleanEmail =
      String(
        loginDetails?.email || ""
      )
        .trim()
        .toLowerCase();


    if (!cleanEmail) {

      alert(
        "Student email is required."
      );

      return;

    }


    /*
    ================================================
    ONE EMAIL = ONE ATTEMPT
    ================================================
    */

    if (
      checkAlreadyAttempted(
        cleanEmail
      )
    ) {

      alert(

        "This email has already completed this mock test. You cannot attempt this test again."

      );

      return;

    }


    /*
    ================================================
    LOAD QUESTIONS
    ================================================
    */

    try {

      const savedQuestions =
        localStorage.getItem(
          "raisetech_questions"
        );


      if (savedQuestions) {

        const parsedQuestions =
          JSON.parse(
            savedQuestions
          );


        if (
          Array.isArray(
            parsedQuestions
          )
        ) {

          setQuestions(
            parsedQuestions
          );

        }

      }

    } catch (error) {

      console.error(
        "Could not load questions:",
        error
      );

    }


    /*
    ================================================
    SAVE VERIFIED LOGIN DETAILS
    ================================================

    IMPORTANT:

    Username remains username.
    Email remains email.
    They are NOT used as student name.
    ================================================
    */

    const verifiedStudent = {

      username:
        String(
          loginDetails?.username || ""
        ).trim(),

      email:
        cleanEmail,

      mobile:
        String(
          loginDetails?.mobile || ""
        ).replace(
          /\D/g,
          ""
        ),

      otpVerified:
        true

    };


    /*
    ================================================
    UPDATE STATE
    ================================================
    */

    setStudentLoginDetails(
      verifiedStudent
    );


    /*
    ================================================
    SAVE LOGIN DETAILS
    ================================================
    */

    try {

      localStorage.setItem(

        "raisetech_student_login",

        JSON.stringify(
          verifiedStudent
        )

      );

    } catch (error) {

      console.error(
        "Could not save student login:",
        error
      );

    }


    /*
    ================================================
    STUDENT LOGGED IN
    ================================================
    */

    setIsStudentLoggedIn(
      true
    );


    /*
    ================================================
    OPEN REGISTRATION
    ================================================
    */

    setPage(
      "student"
    );

  }


  /*
  =======================================================
  STUDENT LOGOUT
  =======================================================
  */

  function handleStudentLogout() {

    setIsStudentLoggedIn(
      false
    );


    setStudentLoginDetails(
      {}
    );


    setStudentDetails(
      {}
    );


    setTestResult(
      null
    );


    /*
    ================================================
    REMOVE ONLY STUDENT SESSION DATA
    ================================================
    */

    try {

      localStorage.removeItem(
        "raisetech_student"
      );


      localStorage.removeItem(
        "raisetech_student_login"
      );

    } catch (error) {

      console.error(
        "Could not clear student session:",
        error
      );

    }


    /*
    IMPORTANT:

    Do NOT remove:

    raisetech_questions
    raisetech_attempts

    because those are required for the
    exam and one-attempt system.
    */


    setPage(
      "dashboard"
    );

  }


  /*
  =======================================================
  START TEST
  =======================================================
  */

  function handleStartTest(
    details
  ) {

    console.log(
      "Student registration details:",
      details
    );


    /*
    ================================================
    QUESTIONS
    ================================================
    */

    if (
      questions.length === 0
    ) {

      alert(

        "No question paper is available. Please ask the admin to upload the question paper first."

      );

      return;

    }


    /*
    ================================================
    NAME
    ================================================
    */

    const cleanName =
      String(
        details?.name || ""
      ).trim();


    /*
    IMPORTANT:

    Do NOT use username as fallback.
    Do NOT use email as fallback.
    ================================================
    */

    if (!cleanName) {

      alert(
        "Please enter the student name."
      );

      return;

    }


    /*
    ================================================
    ROLL NUMBER
    ================================================
    */

    const cleanRollNumber =
      String(
        details?.rollNumber || ""
      ).trim();


    if (!cleanRollNumber) {

      alert(
        "Please enter the roll number."
      );

      return;

    }


    /*
    ================================================
    EMAIL
    ================================================
    */

    const cleanEmail =
      String(
        details?.email ||
        studentLoginDetails?.email ||
        ""
      )
        .trim()
        .toLowerCase();


    if (!cleanEmail) {

      alert(
        "Student email is required."
      );

      return;

    }


    /*
    ================================================
    OTP CHECK
    ================================================
    */

    if (
      studentLoginDetails?.otpVerified !==
      true
    ) {

      alert(

        "OTP verification is required before starting the mock test."

      );


      setPage(
        "student-login"
      );


      return;

    }


    /*
    ================================================
    VERIFIED EMAIL
    ================================================
    */

    const verifiedEmail =
      String(
        studentLoginDetails?.email || ""
      )
        .trim()
        .toLowerCase();


    /*
    ================================================
    EMAIL MUST MATCH
    ================================================
    */

    if (
      verifiedEmail &&
      verifiedEmail !== cleanEmail
    ) {

      alert(

        "The email must match the email verified during OTP login."

      );

      return;

    }


    /*
    ================================================
    ONE EMAIL = ONE ATTEMPT
    ================================================
    */

    if (
      checkAlreadyAttempted(
        cleanEmail
      )
    ) {

      alert(

        "This email has already completed this mock test. You cannot attempt this test again."

      );

      return;

    }


    /*
    ================================================
    CREATE FINAL STUDENT DETAILS
    ================================================
    */

    const completeStudentDetails = {

      /*
      ==============================================
      ACTUAL STUDENT NAME
      ==============================================

      ONLY from StudentDetails form.
      ==============================================
      */

      name:
        cleanName,


      /*
      ==============================================
      USERNAME
      ==============================================

      Kept separately.
      ==============================================
      */

      username:
        String(
          studentLoginDetails?.username || ""
        ).trim(),


      /*
      ==============================================
      ROLL NUMBER
      ==============================================
      */

      rollNumber:
        cleanRollNumber,


      /*
      ==============================================
      EMAIL
      ==============================================
      */

      email:
        cleanEmail,


      /*
      ==============================================
      MOBILE
      ==============================================
      */

      mobile:
        String(
          studentLoginDetails?.mobile ||
          details?.mobile ||
          ""
        ).replace(
          /\D/g,
          ""
        ),


      /*
      ==============================================
      OTP VERIFIED
      ==============================================
      */

      otpVerified:
        true

    };


    /*
    ================================================
    DEBUG
    ================================================
    */

    console.log(
      "========================================"
    );

    console.log(
      "FINAL STUDENT DETAILS"
    );

    console.log(
      "Name:",
      completeStudentDetails.name
    );

    console.log(
      "Username:",
      completeStudentDetails.username
    );

    console.log(
      "Roll Number:",
      completeStudentDetails.rollNumber
    );

    console.log(
      "Email:",
      completeStudentDetails.email
    );

    console.log(
      "Mobile:",
      completeStudentDetails.mobile
    );

    console.log(
      "OTP Verified:",
      completeStudentDetails.otpVerified
    );

    console.log(
      "========================================"
    );


    /*
    ================================================
    SAVE STUDENT DETAILS
    ================================================
    */

    setStudentDetails(
      completeStudentDetails
    );


    /*
    ================================================
    LOCAL STORAGE
    ================================================
    */

    try {

      localStorage.setItem(

        "raisetech_student",

        JSON.stringify(
          completeStudentDetails
        )

      );

    } catch (error) {

      console.error(
        "Could not save student details:",
        error
      );

    }


    /*
    ================================================
    OPEN TEST
    ================================================
    */

    setPage(
      "test"
    );

  }


  /*
  =======================================================
  TEST SUBMIT
  =======================================================
  */

  function handleTestSubmit(
    result
  ) {

    console.log(
      "Test submitted:",
      result
    );


    /*
    ================================================
    SAVE RESULT
    ================================================
    */

    setTestResult(
      result
    );


    /*
    ================================================
    OPEN SUBMIT SCREEN
    ================================================
    */

    setPage(
      "submit"
    );

  }


  /*
  =======================================================
  DASHBOARD
  =======================================================
  */

  if (
    page === "dashboard"
  ) {

    return (

      <Dashboard

        onAdmin={
          openAdminLogin
        }

        onStudent={
          openStudentLogin
        }

      />

    );

  }


  /*
  =======================================================
  ADMIN LOGIN
  =======================================================
  */

  if (
    !isAdminLoggedIn &&
    page === "admin"
  ) {

    return (

      <AdminLogin

        onLogin={
          handleAdminLogin
        }

      />

    );

  }


  /*
  =======================================================
  STUDENT LOGIN
  =======================================================
  */

  if (
    !isStudentLoggedIn &&
    (
      page === "student" ||
      page === "student-login"
    )
  ) {

    return (

      <StudentLogin

        onLogin={
          handleStudentLogin
        }

      />

    );

  }


  /*
  =======================================================
  MAIN APPLICATION
  =======================================================
  */

  return (

    <div className="app">


      {/* =================================================
          HEADER
      ================================================= */}

      <header className="app-header">


        {/* BRAND */}

        <div className="brand">

          <h1>
            RaiseTech
          </h1>


          <p>
            Online Mock Test System
          </p>

        </div>


        {/* =================================================
            NAVIGATION
        ================================================= */}

        <nav className="app-nav">


          {/* ===============================================
              ADMIN
          =============================================== */}

          {isAdminLoggedIn && (

            <button

              className={

                page === "admin"
                  ? "active"
                  : ""

              }

              onClick={() =>
                setPage(
                  "admin"
                )
              }

            >

              Admin

            </button>

          )}


          {/* ===============================================
              STUDENT
          =============================================== */}

          <button

            className={

              page === "student" ||
              page === "test" ||
              page === "submit"

                ? "active"
                : ""

            }

            onClick={() => {

              if (
                isStudentLoggedIn
              ) {

                setPage(
                  "student"
                );

              } else {

                setPage(
                  "student-login"
                );

              }

            }}

          >

            Student

          </button>


          {/* ===============================================
              ADMIN LOGOUT
          =============================================== */}

          {isAdminLoggedIn && (

            <button

              className="logout-button"

              onClick={
                handleAdminLogout
              }

            >

              Admin Logout

            </button>

          )}


          {/* ===============================================
              STUDENT LOGOUT
          =============================================== */}

          {isStudentLoggedIn && (

            <button

              className="student-logout-button"

              onClick={
                handleStudentLogout
              }

            >

              Student Logout

            </button>

          )}


        </nav>


      </header>


      {/* =================================================
          MAIN
      ================================================= */}

      <main className="app-container">


        {/* ===============================================
            ADMIN PANEL
        =============================================== */}

        {page === "admin" &&
          isAdminLoggedIn && (

            <AdminPanel

              onQuestionsUploaded={
                handleQuestionsUploaded
              }

            />

          )}


        {/* ===============================================
            STUDENT DETAILS
        =============================================== */}

        {page === "student" &&
          isStudentLoggedIn && (

            <StudentDetails

              questions={
                questions
              }


              /*
              IMPORTANT:

              Pass OTP verified login details
              to StudentDetails.
              */

              studentLoginDetails={
                studentLoginDetails
              }


              onStartTest={
                handleStartTest
              }

            />

          )}


        {/* ===============================================
            TEST SCREEN
        =============================================== */}

        {page === "test" &&
          isStudentLoggedIn && (

            <TestScreen

              questions={
                questions
              }


              studentDetails={
                studentDetails
              }


              onSubmit={
                handleTestSubmit
              }

            />

          )}


        {/* ===============================================
            SUBMIT SCREEN
        =============================================== */}

        {page === "submit" &&
          isStudentLoggedIn && (

            <SubmitScreen

              result={
                testResult
              }

            />

          )}


      </main>


    </div>

  );

}


export default App;