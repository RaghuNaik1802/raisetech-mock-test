/*
=========================================================
QUESTION PARSER
=========================================================

Supports:

1. Normal MCQ
   Question + A/B/C/D

2. Guess the Output
   Java program

3. Programming / Coding
   Write a Java program...

Works even when PDF extraction puts
multiple questions on the same line.
=========================================================
*/


export function parseQuestionPaper(pdfText) {

    if (!pdfText || !pdfText.trim()) {
        return [];
    }

    const text = cleanText(pdfText);

    console.log(
        "========== START PARSING =========="
    );

    console.log(text);


    /*
    -----------------------------------------------------
    REMOVE SECTION HEADINGS
    -----------------------------------------------------
    */

    const cleanedText =
        removeSectionHeadings(text);


    /*
    -----------------------------------------------------
    EXTRACT ALL QUESTION BLOCKS
    -----------------------------------------------------
    */

    const blocks =
        extractQuestionBlocks(cleanedText);


    console.log(
        "Question blocks detected:",
        blocks.length
    );


    /*
    -----------------------------------------------------
    CLASSIFY QUESTIONS
    -----------------------------------------------------
    */

    const questions = [];


    blocks.forEach(block => {

        const question =
            classifyQuestion(block);


        if (question) {

            questions.push(question);

        }

    });


    /*
    -----------------------------------------------------
    ASSIGN APPLICATION IDS
    -----------------------------------------------------
    */

    const finalQuestions =
        questions.map(
            (question, index) => ({

                ...question,

                id: index + 1,

                questionNumber: index + 1

            })
        );


    /*
    -----------------------------------------------------
    DEBUG INFORMATION
    -----------------------------------------------------
    */

    console.log(
        "========== PARSING RESULT =========="
    );


    console.log(
        "Total:",
        finalQuestions.length
    );


    console.log(
        "MCQ:",
        finalQuestions.filter(
            q => q.type === "mcq"
        ).length
    );


    console.log(
        "OUTPUT:",
        finalQuestions.filter(
            q => q.type === "output"
        ).length
    );


    console.log(
        "CODING:",
        finalQuestions.filter(
            q => q.type === "coding"
        ).length
    );


    console.log(
        finalQuestions
    );


    return finalQuestions;

}


/*
=========================================================
CLEAN TEXT
=========================================================
*/

function cleanText(text) {

    return text

        .replace(
            /---\s*PAGE\s+\d+\s*---/gi,
            "\n"
        )

        .replace(
            /\u00A0/g,
            " "
        )

        .replace(
            /\r\n/g,
            "\n"
        )

        .replace(
            /\r/g,
            "\n"
        )

        .replace(
            /[“”]/g,
            '"'
        )

        .replace(
            /[‘’]/g,
            "'"
        )

        /*
        IMPORTANT:

        Don't collapse newlines into spaces.

        Java code and question boundaries
        depend on them.
        */

        .replace(
            /[ \t]+/g,
            " "
        )

        .replace(
            /\n{3,}/g,
            "\n\n"
        )

        .trim();

}


/*
=========================================================
REMOVE SECTION HEADINGS
=========================================================
*/

function removeSectionHeadings(text) {

    return text

        .replace(
            /Guess\s+the\s+Output/gi,
            ""
        )

        .replace(
            /Technical\s+Coding/gi,
            ""
        )

        .replace(
            /Programming\s+Questions/gi,
            ""
        )

        .replace(
            /\bMCQ\b/gi,
            ""
        )

        .trim();

}


/*
=========================================================
EXTRACT QUESTION BLOCKS
=========================================================

IMPORTANT:

The PDF extractor can produce:

} } 5.class Test {

instead of:

} }

5. class Test {

Therefore we look for a question number
even if it is immediately after }.

Supported:

1.
1. 
1.class
1. class
1.Write
1. Write
=========================================================
*/

function extractQuestionBlocks(text) {

    const regex =
        /(?:^|\s)(\d+)\.\s*/g;


    const matches =
        [...text.matchAll(regex)];


    const blocks = [];


    for (
        let i = 0;
        i < matches.length;
        i++
    ) {

        const match =
            matches[i];


        const number =
            Number(match[1]);


        /*
        Ignore numbers that are obviously
        not question numbers.
        */

        if (
            number < 1 ||
            number > 100
        ) {

            continue;

        }


        /*
        Start after "1."
        */

        const start =
            match.index +
            match[0].length;


        /*
        End before next question number
        */

        const end =
            i + 1 < matches.length

                ? matches[i + 1].index

                : text.length;


        const content =
            text
                .substring(
                    start,
                    end
                )
                .trim();


        if (!content) {
            continue;
        }


        blocks.push({

            number,

            content

        });

    }


    return blocks;

}


/*
=========================================================
CLASSIFY QUESTION
=========================================================
*/

function classifyQuestion(block) {

    const number =
        block.number;


    const content =
        block.content;


    /*
    -----------------------------------------------------
    MCQ
    -----------------------------------------------------
    */

    const options =
        extractOptions(content);


    if (
        options.length >= 2
    ) {

        return {

            originalNumber:
                number,

            type:
                "mcq",

            title:
                removeOptions(content),

            question:
                removeOptions(content),

            options:
                options,

            answer:
                "",

            marks:
                1

        };

    }


    /*
    -----------------------------------------------------
    CODING
    -----------------------------------------------------
    */

    if (
        isCodingQuestion(content)
    ) {

        return parseCodingQuestion(
            number,
            content
        );

    }


    /*
    -----------------------------------------------------
    OUTPUT
    -----------------------------------------------------
    */

    if (
        isOutputQuestion(content)
    ) {

        return parseOutputQuestion(
            number,
            content
        );

    }


    /*
    -----------------------------------------------------
    JAVA CODE FALLBACK
    -----------------------------------------------------
    */

    if (
        containsJavaCode(content)
    ) {

        return parseOutputQuestion(
            number,
            content
        );

    }


    /*
    -----------------------------------------------------
    UNKNOWN

    Treat unknown numbered questions as coding.
    -----------------------------------------------------
    */

    return parseCodingQuestion(
        number,
        content
    );

}


/*
=========================================================
MCQ OPTIONS
=========================================================
*/

function extractOptions(content) {

    const options = [];


    /*
    Example:

    A) Java
    B) Python
    C) C++
    D) JavaScript
    */


    const regex =
        /(?:^|\n|\s)([A-D])[\)\.]\s*(.*?)(?=\s+[A-D][\)\.]|\n|$)/gis;


    const matches =
        [...content.matchAll(regex)];


    matches.forEach(match => {

        const value =
            match[2].trim();


        if (value) {

            options.push(value);

        }

    });


    return options;

}


/*
=========================================================
REMOVE OPTIONS
=========================================================
*/

function removeOptions(content) {

    const index =
        content.search(
            /(?:^|\s)A[\)\.]\s*/i
        );


    if (
        index === -1
    ) {

        return content.trim();

    }


    return content
        .substring(
            0,
            index
        )
        .trim();

}


/*
=========================================================
CODING QUESTION DETECTION
=========================================================
*/

function isCodingQuestion(content) {

    const lower =
        content.toLowerCase();


    const keywords = [

        "write a java program",

        "write java program",

        "write a program",

        "develop a java program",

        "create a java program",

        "implement a java program",

        "program to",

        "find the given number",

        "find out",

        "determine whether",

        "check given string",

        "display the string",

        "display number",

        "print below pattern",

        "find all duplicate",

        "palindrome",

        "fibonacci",

        "recursion"

    ];


    for (
        const keyword of keywords
    ) {

        if (
            lower.includes(keyword)
        ) {

            return true;

        }

    }


    return false;

}


/*
=========================================================
PARSE CODING QUESTION
=========================================================
*/

function parseCodingQuestion(
    number,
    content
) {

    /*
    INPUT
    */

    let input = "";


    const inputMatch =
        content.match(
            /\binput\s*:?\s*([\s\S]*?)(?=\boutput\s*:|$)/i
        );


    if (
        inputMatch
    ) {

        input =
            inputMatch[1]
                .trim();

    }


    /*
    OUTPUT
    */

    let expectedOutput = "";


    const outputMatch =
        content.match(
            /\boutput\s*:?\s*([\s\S]*)$/i
        );


    if (
        outputMatch
    ) {

        expectedOutput =
            outputMatch[1]
                .trim();

    }


    /*
    PROBLEM STATEMENT
    */

    let problem =
        content;


    problem =
        problem.replace(
            /\binput\s*:?\s*[\s\S]*?(?=\boutput\s*:|$)/i,
            ""
        );


    problem =
        problem.replace(
            /\boutput\s*:?\s*[\s\S]*$/i,
            ""
        );


    problem =
        problem.trim();


    return {

        originalNumber:
            number,

        type:
            "coding",

        title:
            getCodingTitle(problem),

        question:
            problem,

        input:
            input,

        expectedOutput:
            expectedOutput,

        language:
            "java",

        answer:
            "",

        marks:
            10

    };

}


/*
=========================================================
CODING TITLE
=========================================================
*/

function getCodingTitle(problem) {

    const lines =
        problem
            .split("\n")
            .map(
                line => line.trim()
            )
            .filter(
                Boolean
            );


    if (
        lines.length === 0
    ) {

        return "Programming Question";

    }


    return lines[0];

}


/*
=========================================================
OUTPUT QUESTION DETECTION
=========================================================
*/

function isOutputQuestion(content) {

    const lower =
        content.toLowerCase();


    /*
    Explicit phrase
    */

    if (
        lower.includes(
            "what will be the output"
        )
    ) {

        return true;

    }


    /*
    Java main method
    */

    if (
        lower.includes(
            "public static void main"
        )
    ) {

        return true;

    }


    /*
    Common Java output classes
    */

    if (
        lower.includes(
            "system.out.println"
        )
    ) {

        return true;

    }


    return false;

}


/*
=========================================================
JAVA CODE DETECTION
=========================================================
*/

function containsJavaCode(content) {

    const patterns = [

        /public\s+class\s+\w+/i,

        /\bclass\s+\w+\s*\{/i,

        /public\s+static\s+void\s+main/i,

        /static\s+void\s+main/i,

        /System\.out\.println/i,

        /System\.out\.print/i,

        /HashMap\s*</i,

        /HashSet\s*</i,

        /TreeMap\s*</i,

        /LinkedHashMap\s*</i,

        /ArrayList\s*</i,

        /String\s+\w+\s*=/i,

        /int\s+\w+\s*=/i,

        /extends\s+\w+/i

    ];


    return patterns.some(
        pattern =>
            pattern.test(content)
    );

}


/*
=========================================================
PARSE OUTPUT QUESTION
=========================================================
*/

function parseOutputQuestion(
    number,
    content
) {

    /*
    Remove output wording
    */

    let code =
        content.replace(
            /what\s+will\s+be\s+the\s+output\s*\??/gi,
            ""
        );


    /*
    Find Java class
    */

    const publicClassIndex =
        code.search(
            /public\s+class/i
        );


    const classIndex =
        code.search(
            /(?:^|\s)class\s+\w+/i
        );


    if (
        publicClassIndex !== -1
    ) {

        code =
            code.substring(
                publicClassIndex
            );

    }

    else if (
        classIndex !== -1
    ) {

        code =
            code.substring(
                classIndex
            );

    }


    code =
        cleanJavaCode(code);


    return {

        originalNumber:
            number,

        type:
            "output",

        title:
            `Question ${number} - Guess the Output`,

        question:
            "What will be the output of the following Java program?",

        code:
            code,

        language:
            "java",

        answer:
            "",

        marks:
            1

    };

}


/*
=========================================================
CLEAN JAVA CODE
=========================================================
*/

function cleanJavaCode(code) {

    return code

        .replace(
            /Guess\s+the\s+Output/gi,
            ""
        )

        .replace(
            /MCQ/gi,
            ""
        )

        .replace(
            /Programming\s+Questions/gi,
            ""
        )

        .replace(
            /What\s+will\s+be\s+the\s+output\s*\??/gi,
            ""
        )

        .trim();

}