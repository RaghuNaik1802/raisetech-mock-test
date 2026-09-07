import { useState } from "react";
import { generateResponsePDF } from "../utils/pdfGenerator";


function SubmitScreen({
  result
}) {

  const [generating, setGenerating] =
    useState(false);

  const [generated, setGenerated] =
    useState(false);

  const [error, setError] =
    useState("");


  /*
  =====================================================
  NO RESULT
  =====================================================
  */

  if (!result) {

    return (

      <div className="submit-screen">

        <div className="submit-card">

          <h2>
            No Submission Found
          </h2>

          <p>
            No test submission is available.
          </p>

        </div>

      </div>

    );

  }


  /*
  =====================================================
  STUDENT DETAILS
  =====================================================
  */

  const student =
    result.student || {};

  const questions =
    result.questions || [];

  const answers =
    result.answers || {};


  /*
  =====================================================
  ANSWER COUNT
  =====================================================
  */

  const answeredCount =
    Object.values(answers).filter(
      answer =>
        answer !== null &&
        answer !== undefined &&
        String(answer).trim() !== ""
    ).length;


  /*
  =====================================================
  GENERATE PDF
  =====================================================
  */

  async function handleGeneratePDF() {

    try {

      setGenerating(true);

      setError("");


      console.log(
        "Generating response PDF..."
      );


      await generateResponsePDF(
        result
      );


      setGenerated(true);


    } catch (err) {

      console.error(
        "PDF generation error:",
        err
      );


      setError(
        err.message ||
        "Unable to generate PDF."
      );

    } finally {

      setGenerating(false);

    }

  }


  /*
  =====================================================
  UI
  =====================================================
  */

  return (

    <div className="submit-screen">

      <div className="submit-card">


        {/* SUCCESS */}

        <div className="submission-success-icon">

          ✓

        </div>


        <h2>
          Test Submitted Successfully
        </h2>


        <p className="submission-message">

          Your test responses have been
          recorded successfully.

        </p>


        {/* ============================================
            STUDENT DETAILS
        ============================================ */}

        <div className="submission-details">

          <div className="submission-detail">

            <span>
              Student Name
            </span>

            <strong>
              {student.name || "-"}
            </strong>

          </div>


          <div className="submission-detail">

            <span>
              Roll Number
            </span>

            <strong>
              {student.rollNumber || "-"}
            </strong>

          </div>


          <div className="submission-detail">

            <span>
              Email
            </span>

            <strong>
              {student.email || "-"}
            </strong>

          </div>


          <div className="submission-detail">

            <span>
              Total Questions
            </span>

            <strong>
              {questions.length}
            </strong>

          </div>


          <div className="submission-detail">

            <span>
              Answered
            </span>

            <strong>
              {answeredCount}
            </strong>

          </div>

        </div>


        {/* ============================================
            GENERATE PDF
        ============================================ */}

        <div className="response-pdf-section">

          <h3>
            Student Response PDF
          </h3>


          <p>
            Generate a PDF containing the student's
            answers and coding responses.
          </p>


          <button
            className="generate-pdf-button"
            onClick={
              handleGeneratePDF
            }
            disabled={
              generating
            }
          >

            {generating

              ? "Generating PDF..."

              : generated
                ? "Generate PDF Again"
                : "Generate Response PDF"

            }

          </button>


          {generated && (

            <div className="pdf-success-message">

              ✓ Response PDF generated successfully.

            </div>

          )}


          {error && (

            <div className="pdf-error-message">

              {error}

            </div>

          )}

        </div>

      </div>

    </div>

  );

}


export default SubmitScreen;