import { useState } from "react";

import { readQuestionPaper }
  from "../utils/pdfParser";

import { parseQuestionPaper }
  from "../utils/questionParser";


function PDFUploader({
  onPdfUploaded
}) {

  const [file, setFile] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");


  /*
  =====================================================
  FILE SELECTION
  =====================================================
  */

  async function handleFileChange(event) {

    const selectedFile =
      event.target.files[0];


    if (!selectedFile) {

      return;

    }


    /*
    -----------------------------------------------------
    CHECK FILE TYPE
    -----------------------------------------------------
    */

    if (
      selectedFile.type !==
      "application/pdf"
    ) {

      setError(
        "Please select a PDF file."
      );

      setFile(null);

      return;

    }


    setFile(selectedFile);

    setError("");

    setLoading(true);


    /*
    =====================================================
    CREATE ORIGINAL PDF URL
    =====================================================
    */

    const pdfUrl =
      URL.createObjectURL(
        selectedFile
      );


    try {

      /*
      ---------------------------------------------------
      READ PDF
      ---------------------------------------------------
      */

      console.log(
        "Reading PDF..."
      );


      const pdfText =
        await readQuestionPaper(
          selectedFile
        );


      console.log(
        "PDF text extracted."
      );


      /*
      ---------------------------------------------------
      PARSE QUESTIONS
      ---------------------------------------------------
      */

      const questions =
        parseQuestionPaper(
          pdfText
        );


      console.log(
        "========== QUESTIONS =========="
      );


      console.log(
        questions
      );


      console.log(
        "Total Questions:",
        questions.length
      );


      /*
      ---------------------------------------------------
      SEND EVERYTHING TO ADMIN
      ---------------------------------------------------
      */

      if (
        onPdfUploaded
      ) {

        onPdfUploaded(
          selectedFile,
          pdfUrl,
          questions
        );

      }


    } catch (err) {

      console.error(
        "PDF processing error:",
        err
      );


      /*
      If parsing fails, we still keep
      the original PDF available.
      */

      if (
        onPdfUploaded
      ) {

        onPdfUploaded(
          selectedFile,
          pdfUrl,
          []
        );

      }


      setError(
        err.message ||
        "Unable to process PDF."
      );

    } finally {

      setLoading(false);

    }

  }


  return (

    <div className="pdf-uploader">

      {/* =========================================
          UPLOAD BOX
      ========================================= */}

      <label
        htmlFor="pdfFile"
        className="upload-box"
      >

        <div className="upload-icon">
          📄
        </div>


        <h4>

          {loading

            ? "Processing PDF..."

            : "Upload Question Paper"

          }

        </h4>


        <p>

          {loading

            ? "Please wait..."

            : "Click here to select your PDF"

          }

        </p>


        <input
          id="pdfFile"
          type="file"
          accept="application/pdf,.pdf"
          onChange={
            handleFileChange
          }
        />

      </label>


      {/* =========================================
          ERROR
      ========================================= */}

      {error && (

        <div className="error-message">

          {error}

        </div>

      )}


      {/* =========================================
          SELECTED FILE
      ========================================= */}

      {file && (

        <div className="selected-file">

          <div>

            <strong>
              Selected File
            </strong>

          </div>


          <div className="file-name">

            {file.name}

          </div>


          <div className="file-size">

            {(file.size / 1024).toFixed(2)}
            {" "}KB

          </div>


          {!loading && !error && (

            <div className="success-message">

              ✓ PDF uploaded successfully

            </div>

          )}

        </div>

      )}

    </div>

  );
}


export default PDFUploader;