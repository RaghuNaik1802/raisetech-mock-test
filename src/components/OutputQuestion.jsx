function OutputQuestion({
  question,
  answer,
  onAnswerChange
}) {

  return (

    <div className="test-output-question">


      {/* QUESTION */}

      <div className="test-question-text">

        {question.question ||
          "What will be the output of the following Java program?"
        }

      </div>


      {/* JAVA CODE */}

      <div className="code-title">

        Java Code

      </div>


      <pre className="output-java-code">

        {question.code || ""}

      </pre>


      {/* STUDENT ANSWER */}

      <div className="output-answer-box">

        <label>

          Enter the expected output:

        </label>


        <textarea

          value={answer}

          onChange={(event) =>
            onAnswerChange(
              question.id,
              event.target.value
            )
          }

          placeholder="Write your answer here..."

          rows={6}

          className="output-answer-textarea"

        />

      </div>

    </div>

  );
}


export default OutputQuestion;