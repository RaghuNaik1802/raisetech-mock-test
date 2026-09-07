import { useState } from "react";

import MonacoCodeEditor from "./MonacoCodeEditor";


function CodingQuestion({
  question,
  answer,
  onAnswerChange
}) {

  /*
  =====================================================
  LANGUAGE
  =====================================================
  */

  const [language, setLanguage] =
    useState("java");


  /*
  =====================================================
  DEFAULT CODE
  =====================================================
  */

  function getDefaultCode(
    selectedLanguage
  ) {

    switch (selectedLanguage) {


      // =================================================
      // PYTHON
      // =================================================

      case "python":

        return `def main():

    # Write your Python program here

    pass


if __name__ == "__main__":
    main()
`;


      // =================================================
      // C
      // =================================================

      case "c":

        return `#include <stdio.h>

int main() {

    // Write your C program here

    return 0;
}
`;


      // =================================================
      // C++
      // =================================================

      case "cpp":

        return `#include <iostream>
using namespace std;

int main() {

    // Write your C++ program here

    return 0;
}
`;


      // =================================================
      // JAVASCRIPT
      // =================================================

      case "javascript":

        return `function main() {

    // Write your JavaScript program here

}

main();
`;


      // =================================================
      // JAVA
      // =================================================

      case "java":

      default:

        return `import java.util.*;

public class Main {

    public static void main(String[] args) {

        // Write your Java program here

    }

}
`;

    }

  }


  /*
  =====================================================
  LANGUAGE NAME
  =====================================================
  */

  function getLanguageName() {

    switch (language) {

      case "java":
        return "Java";

      case "python":
        return "Python";

      case "c":
        return "C";

      case "cpp":
        return "C++";

      case "javascript":
        return "JavaScript";

      default:
        return "Java";

    }

  }


  /*
  =====================================================
  LANGUAGE CHANGE
  =====================================================
  */

  function handleLanguageChange(
    event
  ) {

    const selectedLanguage =
      event.target.value;


    /*
    ================================================
    CHECK WHETHER STUDENT HAS WRITTEN CODE
    ================================================
    */

    if (
      answer &&
      answer.trim() !== ""
    ) {

      const confirmChange =
        window.confirm(

          "Changing the language will replace your current code with the new language template. Do you want to continue?"

        );


      /*
      ==============================================
      USER CANCELLED
      ==============================================
      */

      if (!confirmChange) {

        return;

      }

    }


    /*
    ================================================
    CHANGE LANGUAGE
    ================================================
    */

    setLanguage(
      selectedLanguage
    );


    /*
    ================================================
    IMMEDIATELY CHANGE CODE STRUCTURE
    ================================================
    */

    const newCode =
      getDefaultCode(
        selectedLanguage
      );


    onAnswerChange(
      question.id,
      newCode
    );

  }


  /*
  =====================================================
  RETURN
  =====================================================
  */

  return (

    <div className="test-coding-question">


      {/* =================================================
          QUESTION
      ================================================= */}

      <div className="test-question-text preserve-format">

        {question.question}

      </div>


      {/* =================================================
          SAMPLE INPUT
      ================================================= */}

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


      {/* =================================================
          EXPECTED OUTPUT
      ================================================= */}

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


      {/* =================================================
          CODING EDITOR
      ================================================= */}

      <div className="coding-editor">


        {/* =================================================
            EDITOR TOP
        ================================================= */}

        <div className="coding-editor-top">


          {/* TITLE */}

          <h4>

            Write Your{" "}

            {getLanguageName()}

            {" "}Program

          </h4>


          {/* =================================================
              LANGUAGE SELECTOR
          ================================================= */}

          <div className="language-selector">


            <label
              htmlFor={
                `language-${question.id}`
              }
            >

              Language:

            </label>


            <select

              id={
                `language-${question.id}`
              }

              value={
                language
              }

              onChange={
                handleLanguageChange
              }

            >

              <option value="java">
                Java
              </option>

              <option value="python">
                Python
              </option>

              <option value="c">
                C
              </option>

              <option value="cpp">
                C++
              </option>

              <option value="javascript">
                JavaScript
              </option>

            </select>


          </div>


        </div>


        {/* =================================================
            MONACO EDITOR
        ================================================= */}

        <MonacoCodeEditor

          language={
            language
          }

          value={
            answer || ""
          }

          onChange={(value) =>
            onAnswerChange(
              question.id,
              value
            )
          }

          height="500px"

        />


      </div>


    </div>

  );

}


export default CodingQuestion;