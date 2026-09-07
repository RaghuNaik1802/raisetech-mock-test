function MCQQuestion({
  question,
  answer,
  onAnswerChange
}) {

  return (

    <div className="test-mcq-question">

      <div className="test-question-text">

        {question.question}

      </div>


      <div className="test-mcq-options">

        {(question.options || []).map(
          (option, index) => (

            <label
              key={index}
              className={
                `test-mcq-option ${
                  answer === option
                    ? "selected"
                    : ""
                }`
              }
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


              <span className="option-text">

                {option}

              </span>

            </label>

          )
        )}

      </div>

    </div>

  );
}


export default MCQQuestion;