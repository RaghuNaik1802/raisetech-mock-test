import {
  useEffect,
  useRef,
  useState
} from "react";

import MCQQuestion from "./MCQQuestion";
import OutputQuestion from "./OutputQuestion";
import CodingQuestion from "./CodingQuestion";
import Timer from "./Timer";


/*
=========================================================
EXAM ID
=========================================================
*/

const EXAM_ID = "mock-test-1";


/*
=========================================================
MAXIMUM TAB CHANGES
=========================================================
*/

const MAX_TAB_CHANGES = 3;


function TestScreen({
  questions = [],
  studentDetails = {},
  onSubmit
}) {


  /*
  =======================================================
  CURRENT QUESTION
  =======================================================
  */

  const [currentIndex, setCurrentIndex] =
    useState(0);


  /*
  =======================================================
  ANSWERS
  =======================================================
  */

  const [answers, setAnswers] =
    useState({});


  /*
  =======================================================
  SUBMITTED
  =======================================================
  */

  const [submitted, setSubmitted] =
    useState(false);


  /*
  =======================================================
  TAB CHANGE COUNT
  =======================================================
  */

  const [tabChangeCount, setTabChangeCount] =
    useState(0);


  /*
  =======================================================
  WARNING
  =======================================================
  */

  const [tabWarning, setTabWarning] =
    useState("");


  /*
  =======================================================
  AUTO SUBMITTED
  =======================================================
  */

  const [autoSubmitted, setAutoSubmitted] =
    useState(false);


  /*
  =======================================================
  SUBMISSION REF

  Prevents duplicate submission.
  =======================================================
  */

  const submissionStarted =
    useRef(false);


  /*
  =======================================================
  TAB COUNT REF

  Keeps the latest count available
  inside event handlers.
  =======================================================
  */

  const tabChangeCountRef =
    useRef(0);


  /*
  =======================================================
  SUBMISSION REF

  Keeps latest submitted state.
  =======================================================
  */

  const submittedRef =
    useRef(false);


  /*
  =======================================================
  MARK EMAIL AS ATTEMPTED
  =======================================================
  */

  function markEmailAsAttempted() {

    const email =
      studentDetails?.email
        ?.trim()
        .toLowerCase();


    /*
    No email = nothing to save.
    */

    if (!email) {

      console.warn(
        "Student email not found."
      );

      return;

    }


    try {

      /*
      ==============================================
      GET EXISTING ATTEMPTS
      ==============================================
      */

      const savedAttempts =
        localStorage.getItem(
          "raisetech_attempts"
        );


      let attempts = [];


      if (savedAttempts) {

        try {

          const parsedAttempts =
            JSON.parse(
              savedAttempts
            );


          if (
            Array.isArray(
              parsedAttempts
            )
          ) {

            attempts =
              parsedAttempts;

          }

        } catch (error) {

          console.error(
            "Invalid attempt data:",
            error
          );

        }

      }


      /*
      ==============================================
      CHECK EXISTING ATTEMPT
      ==============================================
      */

      const alreadyAttempted =
        attempts.some(
          attempt =>

            attempt.examId === EXAM_ID &&

            String(
              attempt.email || ""
            )
              .toLowerCase() ===
              email

        );


      /*
      ==============================================
      ALREADY SAVED
      ==============================================
      */

      if (
        alreadyAttempted
      ) {

        return;

      }


      /*
      ==============================================
      SAVE NEW ATTEMPT
      ==============================================
      */

      attempts.push({

        examId:
          EXAM_ID,

        email:
          email,

        username:
          studentDetails?.username || "",

        mobile:
          studentDetails?.mobile || "",

        attemptedAt:
          new Date().toISOString()

      });


      localStorage.setItem(

        "raisetech_attempts",

        JSON.stringify(
          attempts
        )

      );


      console.log(
        "Student attempt saved:",
        email
      );

    } catch (error) {

      console.error(
        "Unable to save student attempt:",
        error
      );

    }

  }


  /*
  =======================================================
  CREATE RESULT
  =======================================================
  */

  function createResult(
    isAutomatic,
    reason
  ) {

    return {

      student:
        studentDetails,

      questions:
        questions,

      answers:
        answers,

      submittedAt:
        new Date().toISOString(),

      autoSubmitted:
        isAutomatic,

      submissionReason:
        reason,

      tabChangeCount:
        tabChangeCountRef.current,

      examId:
        EXAM_ID

    };

  }


  /*
  =======================================================
  FINAL SUBMISSION
  =======================================================
  */

  function submitExam(
    isAutomatic = false,
    reason = ""
  ) {

    /*
    ==============================================
    PREVENT DOUBLE SUBMISSION
    ==============================================
    */

    if (
      submissionStarted.current
    ) {

      return;

    }


    submissionStarted.current =
      true;


    submittedRef.current =
      true;


    setSubmitted(
      true
    );


    /*
    ==============================================
    AUTO SUBMISSION STATE
    ==============================================
    */

    if (
      isAutomatic
    ) {

      setAutoSubmitted(
        true
      );

    }


    /*
    ==============================================
    MARK EMAIL USED
    ==============================================
    */

    markEmailAsAttempted();


    /*
    ==============================================
    CREATE RESULT
    ==============================================
    */

    const result =
      createResult(
        isAutomatic,
        reason
      );


    console.log(
      "================================"
    );

    console.log(
      isAutomatic
        ? "AUTOMATIC TEST SUBMISSION"
        : "MANUAL TEST SUBMISSION"
    );

    console.log(
      result
    );

    console.log(
      "================================"
    );


    /*
    ==============================================
    SEND RESULT TO APP
    ==============================================
    */

    if (onSubmit) {

      onSubmit(
        result
      );

    }

  }


  /*
  =======================================================
  AUTO SUBMIT
  =======================================================
  */

  function autoSubmitTest() {

    submitExam(

      true,

      "Automatically submitted because the student exceeded the maximum of 3 allowed tab changes."

    );

  }


  /*
  =======================================================
  REGISTER TAB CHANGE
  =======================================================
  */

  function registerTabChange() {

    /*
    ==============================================
    DON'T COUNT AFTER SUBMISSION
    ==============================================
    */

    if (
      submittedRef.current ||
      submissionStarted.current
    ) {

      return;

    }


    /*
    ==============================================
    INCREASE COUNT
    ==============================================
    */

    const newCount =
      tabChangeCountRef.current + 1;


    tabChangeCountRef.current =
      newCount;


    setTabChangeCount(
      newCount
    );


    /*
    ==============================================
    THIRD TAB CHANGE
    ==============================================
    */

    if (
      newCount >= MAX_TAB_CHANGES
    ) {

      setTabWarning(
        "Maximum tab changes exceeded. Your exam will be submitted automatically."
      );


      /*
      Small delay so student can see
      the final warning before submission.
      */

      setTimeout(() => {

        autoSubmitTest();

      }, 500);


      return;

    }


    /*
    ==============================================
    REMAINING CHANCES
    ==============================================
    */

    const remainingChances =
      MAX_TAB_CHANGES -
      newCount;


    setTabWarning(

      `Warning: You changed the browser tab. ` +
      `${remainingChances} ` +
      `${
        remainingChances === 1
          ? "chance"
          : "chances"
      } left.`

    );


    /*
    ==============================================
    REMOVE WARNING
    ==============================================
    */

    setTimeout(() => {

      if (
        !submittedRef.current
      ) {

        setTabWarning("");

      }

    }, 5000);

  }


  /*
  =======================================================
  TAB VISIBILITY MONITORING
  =======================================================
  */

  useEffect(() => {

    function handleVisibilityChange() {

      /*
      document.hidden === true means
      the student has left the page/tab.
      */

      if (
        document.hidden
      ) {

        registerTabChange();

      }

    }


    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );


    return () => {

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

    };

  }, []);


  /*
  =======================================================
  NO QUESTIONS
  =======================================================
  */

  if (
    !questions ||
    questions.length === 0
  ) {

    return (

      <div className="test-empty">

        <h2>
          No Questions Available
        </h2>

        <p>
          Please upload a question paper first.
        </p>

      </div>

    );

  }


  /*
  =======================================================
  CURRENT QUESTION
  =======================================================
  */

  const currentQuestion =
    questions[currentIndex];


  /*
  =======================================================
  CURRENT ANSWER
  =======================================================
  */

  const currentAnswer =
    answers[
      currentQuestion.id
    ] || "";


  /*
  =======================================================
  UPDATE ANSWER
  =======================================================
  */

  function updateAnswer(
    questionId,
    answer
  ) {

    setAnswers(
      previous => ({

        ...previous,

        [questionId]:
          answer

      })
    );

  }


  /*
  =======================================================
  NEXT QUESTION
  =======================================================
  */

  function handleNext() {

    if (
      currentIndex <
      questions.length - 1
    ) {

      setCurrentIndex(
        currentIndex + 1
      );


      window.scrollTo({

        top: 0,

        behavior: "smooth"

      });

    }

  }


  /*
  =======================================================
  PREVIOUS QUESTION
  =======================================================
  */

  function handlePrevious() {

    if (
      currentIndex > 0
    ) {

      setCurrentIndex(
        currentIndex - 1
      );


      window.scrollTo({

        top: 0,

        behavior: "smooth"

      });

    }

  }


  /*
  =======================================================
  GO TO QUESTION
  =======================================================
  */

  function goToQuestion(
    index
  ) {

    setCurrentIndex(
      index
    );


    window.scrollTo({

      top: 0,

      behavior: "smooth"

    });

  }


  /*
  =======================================================
  MANUAL SUBMIT
  =======================================================
  */

  function handleSubmit() {

    const confirmed =
      window.confirm(

        "Are you sure you want to submit the test?"

      );


    if (
      !confirmed
    ) {

      return;

    }


    submitExam(

      false,

      "Student manually submitted the exam."

    );

  }


  /*
  =======================================================
  SUBMITTED SCREEN
  =======================================================
  */

  if (
    submitted
  ) {

    return (

      <div className="test-submitted">


        <div className="submitted-icon">

          ✓

        </div>


        <h2>

          {
            autoSubmitted
              ? "Exam Automatically Submitted"
              : "Test Submitted Successfully"
          }

        </h2>


        <p>

          {
            autoSubmitted
              ? "You exceeded the maximum number of allowed tab changes."
              : "Your responses have been recorded."
          }

        </p>


        <p>

          Total Questions:

          {" "}

          <strong>

            {
              questions.length
            }

          </strong>

        </p>


        <p>

          Answered:

          {" "}

          <strong>

            {
              Object.keys(
                answers
              ).length
            }

          </strong>

        </p>


        <p>

          Tab Changes:

          {" "}

          <strong>

            {
              tabChangeCount
            }

            {" / "}

            {
              MAX_TAB_CHANGES
            }

          </strong>

        </p>


        {autoSubmitted && (

          <p className="auto-submit-message">

            Exam submitted automatically
            because the maximum number of
            tab changes was exceeded.

          </p>

        )}


      </div>

    );

  }


  /*
  =======================================================
  CHANCES LEFT
  =======================================================
  */

  const chancesLeft =
    Math.max(

      0,

      MAX_TAB_CHANGES -
      tabChangeCount

    );


  /*
  =======================================================
  RENDER
  =======================================================
  */

  return (

    <div className="test-screen">


      {/* =================================================
          TEST HEADER
      ================================================= */}

      <div className="test-header">


        <div>

          <h2>

            RaiseTech Mock Test

          </h2>


          {studentDetails.username && (

            <p>

              Student:

              {" "}

              <strong>

                {
                  studentDetails.username
                }

              </strong>

            </p>

          )}


          {studentDetails.email && (

            <p>

              Email:

              {" "}

              <strong>

                {
                  studentDetails.email
                }

              </strong>

            </p>

          )}

        </div>


        {/* TIMER */}

        <Timer />

      </div>


      {/* =================================================
          EXAM MONITORING
      ================================================= */}

      <div className="exam-monitoring">


        <div className="monitoring-title">

          ⚠ Exam Monitoring

        </div>


        <div className="monitoring-info">


          {/* TAB CHANGES */}

          <div className="monitor-item">

            <span>

              Tab Changes

            </span>


            <strong>

              {tabChangeCount}

              {" / "}

              {MAX_TAB_CHANGES}

            </strong>

          </div>


          {/* CHANCES LEFT */}

          <div className="monitor-item">

            <span>

              Chances Left

            </span>


            <strong>

              {chancesLeft}

            </strong>

          </div>


        </div>


        {/* WARNING */}

        {tabWarning && (

          <div className="tab-warning">

            {tabWarning}

          </div>

        )}


      </div>


      {/* =================================================
          QUESTION NAVIGATION
      ================================================= */}

      <div className="question-navigation">


        <div className="navigation-title">

          Questions

        </div>


        <div className="question-buttons">


          {questions.map(

            (
              question,
              index
            ) => (

              <button

                key={
                  question.id ||
                  index
                }

                className={

                  getQuestionButtonClass(

                    index,

                    currentIndex,

                    answers[
                      question.id
                    ]

                  )

                }

                onClick={() =>
                  goToQuestion(
                    index
                  )
                }

              >

                {index + 1}

              </button>

            )

          )}


        </div>


      </div>


      {/* =================================================
          CURRENT QUESTION
      ================================================= */}

      <div className="current-question-card">


        {/* QUESTION HEADER */}

        <div className="current-question-header">


          <div>

            <span className="current-question-number">

              Question{" "}

              {currentIndex + 1}

              {" "}

              of{" "}

              {questions.length}

            </span>

          </div>


          <span

            className={

              `question-type-badge ${

                currentQuestion.type

              }`

            }

          >

            {
              getTypeName(
                currentQuestion.type
              )
            }

          </span>


        </div>


        {/* =================================================
            MCQ
        ================================================= */}

        {currentQuestion.type === "mcq" && (

          <MCQQuestion

            question={
              currentQuestion
            }

            answer={
              currentAnswer
            }

            onAnswerChange={
              updateAnswer
            }

          />

        )}


        {/* =================================================
            GUESS THE OUTPUT
        ================================================= */}

        {currentQuestion.type === "output" && (

          <OutputQuestion

            question={
              currentQuestion
            }

            answer={
              currentAnswer
            }

            onAnswerChange={
              updateAnswer
            }

          />

        )}


        {/* =================================================
            CODING
        ================================================= */}

        {currentQuestion.type === "coding" && (

          <CodingQuestion

            question={
              currentQuestion
            }

            answer={
              currentAnswer
            }

            onAnswerChange={
              updateAnswer
            }

          />

        )}


      </div>


      {/* =================================================
          TEST FOOTER
      ================================================= */}

      <div className="test-footer">


        {/* PREVIOUS */}

        <button

          className="previous-button"

          disabled={
            currentIndex === 0
          }

          onClick={
            handlePrevious
          }

        >

          ← Previous

        </button>


        {/* PROGRESS */}

        <div className="footer-progress">

          {
            Object.keys(
              answers
            ).length
          }

          {" / "}

          {
            questions.length
          }

          {" answered"}

        </div>


        {/* NEXT / SUBMIT */}

        {currentIndex ===
        questions.length - 1 ? (

          <button

            className="submit-test-button"

            onClick={
              handleSubmit
            }

          >

            Submit Test

          </button>

        ) : (

          <button

            className="next-button"

            onClick={
              handleNext
            }

          >

            Next →

          </button>

        )}


      </div>


    </div>

  );

}


/*
=========================================================
QUESTION BUTTON CLASS
=========================================================
*/

function getQuestionButtonClass(
  index,
  currentIndex,
  answer
) {

  /*
  ==============================================
  CURRENT
  ==============================================
  */

  if (
    index === currentIndex
  ) {

    return (
      "question-nav-button current"
    );

  }


  /*
  ==============================================
  ANSWERED
  ==============================================
  */

  if (
    answer &&
    typeof answer === "string" &&
    answer.trim() !== ""
  ) {

    return (
      "question-nav-button answered"
    );

  }


  /*
  ==============================================
  NON-STRING ANSWER
  ==============================================
  */

  if (
    answer
  ) {

    return (
      "question-nav-button answered"
    );

  }


  /*
  ==============================================
  NOT ANSWERED
  ==============================================
  */

  return (
    "question-nav-button"
  );

}


/*
=========================================================
QUESTION TYPE
=========================================================
*/

function getTypeName(
  type
) {

  if (
    type === "mcq"
  ) {

    return "MCQ";

  }


  if (
    type === "output"
  ) {

    return "GUESS THE OUTPUT";

  }


  if (
    type === "coding"
  ) {

    return "CODING";

  }


  return "QUESTION";

}


export default TestScreen;