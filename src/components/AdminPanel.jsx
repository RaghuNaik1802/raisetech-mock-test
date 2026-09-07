import { useState } from "react";

import PDFUploader from "./PDFUploader";
import QuestionPreview from "./QuestionPreview";


function AdminPanel({
  onQuestionsUploaded
}) {

  const [pdfUrl, setPdfUrl] =
    useState(null);

  const [fileName, setFileName] =
    useState("");

  const [questions, setQuestions] =
    useState([]);


  /*
  =====================================================
  PDF UPLOADED
  =====================================================
  */

  function handlePdfUploaded(
    file,
    url,
    parsedQuestions = []
  ) {

    console.log(
      "AdminPanel received questions:",
      parsedQuestions
    );


    /*
    Save PDF information
    */

    setFileName(
      file.name
    );

    setPdfUrl(
      url
    );


    /*
    Save parsed questions
    */

    setQuestions(
      parsedQuestions || []
    );


    /*
    Send questions to App.jsx
    */

    if (
      onQuestionsUploaded
    ) {

      onQuestionsUploaded(
        parsedQuestions || []
      );

    }

  }


  /*
  =====================================================
  QUESTION COUNTS
  =====================================================
  */

  const totalQuestions =
    questions.length;


  const mcqCount =
    questions.filter(
      question =>
        question.type === "mcq"
    ).length;


  const outputCount =
    questions.filter(
      question =>
        question.type === "output"
    ).length;


  const codingCount =
    questions.filter(
      question =>
        question.type === "coding"
    ).length;


  /*
  =====================================================
  UI
  =====================================================
  */

  return (

    <div className="admin-panel">


      {/* =================================================
          PAGE TITLE
      ================================================= */}

      <div className="page-title">

        <h2>
          Admin Panel
        </h2>

        <p>
          Upload your question paper PDF
          to create an online mock test.
        </p>

      </div>


      {/* =================================================
          UPLOAD CARD
      ================================================= */}

      <div className="admin-card">

        <h3>
          Upload Question Paper
        </h3>


        <p className="description">

          The system supports:

        </p>


        <ul className="supported-types">

          <li>
            MCQ Questions
          </li>

          <li>
            Guess the Output Questions
          </li>

          <li>
            Programming / Coding Questions
          </li>

        </ul>


        <PDFUploader
          onPdfUploaded={
            handlePdfUploaded
          }
        />

      </div>


      {/* =================================================
          QUESTION SUMMARY
      ================================================= */}

      {pdfUrl && (

        <div className="admin-card summary-card">

          <div className="summary-header">

            <h3>
              Question Paper Details
            </h3>

            <p>
              {fileName}
            </p>

          </div>


          <div className="summary-grid">


            {/* TOTAL */}

            <div className="summary-box">

              <span>
                Total Questions
              </span>

              <strong>
                {totalQuestions}
              </strong>

            </div>


            {/* MCQ */}

            <div className="summary-box">

              <span>
                MCQ
              </span>

              <strong>
                {mcqCount}
              </strong>

            </div>


            {/* OUTPUT */}

            <div className="summary-box">

              <span>
                Guess Output
              </span>

              <strong>
                {outputCount}
              </strong>

            </div>


            {/* CODING */}

            <div className="summary-box">

              <span>
                Coding
              </span>

              <strong>
                {codingCount}
              </strong>

            </div>

          </div>

        </div>

      )}


      {/* =================================================
          ORIGINAL PDF + TEXT PREVIEW
      ================================================= */}

      {pdfUrl && (

        <div className="admin-card preview-card">

          <QuestionPreview

            pdfUrl={
              pdfUrl
            }

            questions={
              questions
            }

          />

        </div>

      )}

    </div>

  );

}


export default AdminPanel;