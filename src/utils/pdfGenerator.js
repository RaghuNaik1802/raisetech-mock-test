/*
=========================================================
RESPONSE PDF GENERATOR
=========================================================

Creates a PDF containing:

- Student details
- Question number
- Question type
- Question text
- Student MCQ answer
- Student output answer
- Student coding answer
- Submission time

This works completely on the frontend.
No Spring Boot.
No MySQL.
=========================================================
*/


export async function generateResponsePDF(
  result
) {

  /*
  -------------------------------------------------------
  LOAD jsPDF
  -------------------------------------------------------
  */

  const {
    jsPDF
  } = await import("jspdf");


  /*
  -------------------------------------------------------
  CREATE PDF
  -------------------------------------------------------
  */

  const pdf =
    new jsPDF({
      unit: "mm",
      format: "a4"
    });


  const student =
    result.student || {};

  const questions =
    result.questions || [];

  const answers =
    result.answers || {};


  /*
  -------------------------------------------------------
  PAGE SETTINGS
  -------------------------------------------------------
  */

  const pageWidth =
    pdf.internal.pageSize.getWidth();

  const pageHeight =
    pdf.internal.pageSize.getHeight();


  const margin = 15;

  const contentWidth =
    pageWidth -
    margin * 2;


  let y = 18;


  /*
  =======================================================
  HELPER: NEW PAGE
  =======================================================
  */

  function checkPageSpace(
    requiredHeight = 10
  ) {

    if (
      y + requiredHeight >
      pageHeight - 15
    ) {

      pdf.addPage();

      y = 18;

    }

  }


  /*
  =======================================================
  TITLE
  =======================================================
  */

  pdf.setFontSize(20);

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.text(
    "RaiseTech Mock Test",
    pageWidth / 2,
    y,
    {
      align: "center"
    }
  );


  y += 9;


  pdf.setFontSize(15);

  pdf.text(
    "Student Response Report",
    pageWidth / 2,
    y,
    {
      align: "center"
    }
  );


  y += 12;


  /*
  =======================================================
  STUDENT DETAILS
  =======================================================
  */

  pdf.setFontSize(11);

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.text(
    "Student Details",
    margin,
    y
  );


  y += 7;


  pdf.setFont(
    "helvetica",
    "normal"
  );


  const studentDetails = [

    `Name: ${student.name || "-"}`,

    `Roll Number: ${student.rollNumber || "-"}`,

    `Email: ${student.email || "-"}`,

    `Submitted: ${
      result.submittedAt
        ? new Date(
            result.submittedAt
          ).toLocaleString()
        : "-"
    }`

  ];


  studentDetails.forEach(
    detail => {

      checkPageSpace(7);

      pdf.text(
        detail,
        margin,
        y
      );

      y += 6;

    }
  );


  y += 5;


  /*
  =======================================================
  QUESTIONS
  =======================================================
  */

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(13);

  pdf.text(
    "Student Responses",
    margin,
    y
  );


  y += 8;


  /*
  =======================================================
  LOOP QUESTIONS
  =======================================================
  */

  questions.forEach(
    (question, index) => {

      const questionNumber =
        index + 1;


      const answer =
        answers[
          question.id
        ] || "";


      /*
      -----------------------------------------------
      QUESTION HEADER
      -----------------------------------------------
      */

      checkPageSpace(15);


      pdf.setFontSize(11);

      pdf.setFont(
        "helvetica",
        "bold"
      );


      pdf.text(
        `Question ${questionNumber}`,
        margin,
        y
      );


      y += 5;


      /*
      -----------------------------------------------
      QUESTION TYPE
      -----------------------------------------------
      */

      pdf.setFontSize(9);

      pdf.setFont(
        "helvetica",
        "italic"
      );


      pdf.text(
        `Type: ${
          getQuestionType(
            question.type
          )
        }`,
        margin,
        y
      );


      y += 6;


      /*
      -----------------------------------------------
      QUESTION TEXT
      -----------------------------------------------
      */

      pdf.setFont(
        "helvetica",
        "normal"
      );


      pdf.setFontSize(10);


      const questionText =
        String(
          question.question ||
          ""
        );


      const questionLines =
        pdf.splitTextToSize(
          questionText,
          contentWidth
        );


      questionLines.forEach(
        line => {

          checkPageSpace(6);

          pdf.text(
            line,
            margin,
            y
          );

          y += 5;

        }
      );


      y += 2;


      /*
      -----------------------------------------------
      STUDENT ANSWER
      -----------------------------------------------
      */

      pdf.setFont(
        "helvetica",
        "bold"
      );


      pdf.text(
        "Student Answer:",
        margin,
        y
      );


      y += 5;


      pdf.setFont(
        "helvetica",
        "normal"
      );


      const answerText =
        answer
          ? String(answer)
          : "Not Answered";


      /*
      Preserve multiple lines
      in output and coding answers.
      */

      const answerLines =
        pdf.splitTextToSize(
          answerText,
          contentWidth
        );


      answerLines.forEach(
        line => {

          checkPageSpace(6);

          pdf.text(
            line,
            margin,
            y
          );

          y += 5;

        }
      );


      /*
      -----------------------------------------------
      SEPARATOR
      -----------------------------------------------
      */

      checkPageSpace(8);


      y += 3;


      pdf.line(
        margin,
        y,
        pageWidth - margin,
        y
      );


      y += 7;

    }
  );


  /*
  =======================================================
  FOOTER
  =======================================================
  */

  const pageCount =
    pdf.internal.getNumberOfPages();


  for (
    let page = 1;
    page <= pageCount;
    page++
  ) {

    pdf.setPage(page);

    pdf.setFontSize(8);

    pdf.setFont(
      "helvetica",
      "normal"
    );


    pdf.text(
      `RaiseTech - Student Response | Page ${page} of ${pageCount}`,
      pageWidth / 2,
      pageHeight - 8,
      {
        align: "center"
      }
    );

  }


  /*
  =======================================================
  FILE NAME
  =======================================================
  */

  const safeName =
    (student.name ||
      "Student")
      .replace(
        /[^a-zA-Z0-9-_]/g,
        "_"
      );


  const safeRoll =
    (student.rollNumber ||
      "Unknown")
      .replace(
        /[^a-zA-Z0-9-_]/g,
        "_"
      );


  const fileName =
    `RaiseTech_${safeName}_${safeRoll}_Response.pdf`;


  /*
  =======================================================
  DOWNLOAD PDF
  =======================================================
  */

  pdf.save(
    fileName
  );


  return fileName;

}


/*
=========================================================
QUESTION TYPE
=========================================================
*/

function getQuestionType(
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

    return "Guess the Output";

  }


  if (
    type === "coding"
  ) {

    return "Coding";

  }


  return "Question";

}