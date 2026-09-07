import { useState } from "react";
import MonacoCodeEditor from "./MonacoCodeEditor";

function QuestionPreview({
  pdfUrl,
  questions = []
}) {
  // Store all student answers
  const [answers, setAnswers] = useState({});

  function updateAnswer(questionId, answer) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: answer
    }));
  }

  return (
    <div className="question-preview">

      {/* ORIGINAL PDF */}
      {/* {pdfUrl && (
        <div className="original-pdf-section">

          <div className="preview-title">

            <h3>
              Original Question Paper
            </h3>

            <p>
              Original uploaded PDF
            </p>

          </div>

          <div className="pdf-viewer-container">

            <iframe
              src={pdfUrl}
              title="Original Question Paper"
              className="pdf-frame"
            />

          </div>

        </div>
      )} */}


      {/* TEXT QUESTIONS */}
      <div className="text-question-section">

        <div className="text-preview-header">

          <h3>
            Online Test Preview
          </h3>

          <p>
            Questions extracted from the uploaded PDF.
          </p>

        </div>


        {questions.length === 0 ? (

          <div className="empty-preview">

            <h3>
              No questions detected
            </h3>

            <p>
              Please upload a question paper.
            </p>

          </div>

        ) : (

          <div className="questions-container">

            {questions.map((question, index) => (

              <QuestionCard
                key={
                  question.id || index
                }

                question={question}

                index={index}

                answer={
                  answers[
                    question.id
                  ] || ""
                }

                onAnswerChange={
                  updateAnswer
                }

              />

            ))}

          </div>

        )}

      </div>

    </div>
  );
}


/*
=========================================================
QUESTION CARD
=========================================================
*/

function QuestionCard({
  question,
  index,
  answer,
  onAnswerChange
}) {

  const type =
    question.type || "coding";


  return (

    <div className="text-question-card">

      {/* HEADER */}

      <div className="text-question-header">

        <div className="question-number">

          Question {index + 1}

        </div>


        <div
          className={
            `question-type-badge ${type}`
          }
        >

          {getTypeName(type)}

        </div>

      </div>


      {/* BODY */}

      <div className="text-question-body">


        {/* MCQ */}

        {type === "mcq" && (

          <MCQQuestion
            question={question}
            answer={answer}
            onAnswerChange={
              onAnswerChange
            }
          />

        )}


        {/* GUESS OUTPUT */}

        {type === "output" && (

          <OutputQuestion
            question={question}
            answer={answer}
            onAnswerChange={
              onAnswerChange
            }
          />

        )}


        {/* CODING */}

        {type === "coding" && (

          <CodingQuestion
            question={question}
            answer={answer}
            onAnswerChange={
              onAnswerChange
            }
          />

        )}

      </div>

    </div>

  );
}


/*
=========================================================
TYPE NAME
=========================================================
*/

function getTypeName(type) {

  if (type === "mcq") {
    return "MCQ";
  }

  if (type === "output") {
    return "GUESS THE OUTPUT";
  }

  if (type === "coding") {
    return "CODING";
  }

  return "QUESTION";
}


/*
=========================================================
MCQ
=========================================================
*/

function MCQQuestion({
  question,
  answer,
  onAnswerChange
}) {

  return (

    <div className="mcq-question">

      <div className="question-text preserve-format">

        {question.question}

      </div>


      <div className="mcq-options">

        {(question.options || []).map(
          (option, index) => (

            <label
              className="mcq-option"
              key={index}
            >

              <input
                type="radio"

                name={
                  `question-${question.id}`
                }

                value={option}

                checked={
                  answer === option
                }

                onChange={() =>
                  onAnswerChange(
                    question.id,
                    option
                  )
                }
              />


              <span className="option-letter">

                {String.fromCharCode(
                  65 + index
                )}

              </span>


              <span>
                {option}
              </span>

            </label>

          )
        )}

      </div>

    </div>

  );
}


/*
=========================================================
GUESS THE OUTPUT
=========================================================
*/

function OutputQuestion({
  question,
  answer,
  onAnswerChange
}) {

  return (

    <div className="output-question">

      <div className="question-text preserve-format">

        {question.question ||
          "What will be the output of the following Java program?"
        }

      </div>


      {/* JAVA CODE */}

      <pre className="java-code">

        {question.code || ""}

      </pre>


      {/* STUDENT ANSWER */}

      <div className="output-answer">

        <label>
          Enter your answer:
        </label>


        <textarea
          className="output-input"

          value={answer}

          onChange={(event) =>
            onAnswerChange(
              question.id,
              event.target.value
            )
          }

          placeholder="Enter the expected output..."
          rows={5}
        />

      </div>

    </div>

  );
}


/*
=========================================================
CODING
=========================================================
*/

function CodingQuestion({
  question,
  answer,
  onAnswerChange
}) {

  return (

    <div className="coding-question">


      {/* QUESTION */}

      <div className="question-text preserve-format">

        {question.question}

      </div>


      {/* SAMPLE INPUT */}

      {question.input && (

        <div className="sample-section">

          <h4>
            Sample Input
          </h4>

          <pre>
            {question.input}
          </pre>

        </div>

      )}


      {/* EXPECTED OUTPUT */}

      {question.expectedOutput && (

        <div className="sample-section">

          <h4>
            Expected Output
          </h4>

          <pre>
            {question.expectedOutput}
          </pre>

        </div>

      )}


      {/* MONACO */}

      <div className="coding-editor">

        <h4>
          Write Your Java Program
        </h4>


        <MonacoCodeEditor

          language="java"

          value={answer}

          onChange={(value) =>
            onAnswerChange(
              question.id,
              value
            )
          }

          height="450px"

        />

      </div>

    </div>

  );
}


export default QuestionPreview;