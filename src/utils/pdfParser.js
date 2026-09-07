import * as pdfjsLib from "pdfjs-dist";

import workerSrc from
  "pdfjs-dist/build/pdf.worker.min.mjs?url";


pdfjsLib.GlobalWorkerOptions.workerSrc =
  workerSrc;


/*
=========================================================
READ QUESTION PAPER
=========================================================
*/

export async function readQuestionPaper(file) {

  if (!file) {

    throw new Error(
      "No PDF file selected."
    );

  }


  if (
    file.type !==
    "application/pdf"
  ) {

    throw new Error(
      "Please upload a PDF file."
    );

  }


  /*
  -------------------------------------------------------
  READ FILE
  -------------------------------------------------------
  */

  const arrayBuffer =
    await file.arrayBuffer();


  /*
  -------------------------------------------------------
  LOAD PDF
  -------------------------------------------------------
  */

  const pdf =
    await pdfjsLib.getDocument({
      data: arrayBuffer
    }).promise;


  let completeText = "";


  /*
  =======================================================
  READ EVERY PAGE
  =======================================================
  */

  for (
    let pageNumber = 1;
    pageNumber <= pdf.numPages;
    pageNumber++
  ) {

    const page =
      await pdf.getPage(
        pageNumber
      );


    const textContent =
      await page.getTextContent();


    /*
    -----------------------------------------------------
    GET TEXT ITEMS
    -----------------------------------------------------
    */

    const items =
      textContent.items
        .filter(
          item =>
            item.str &&
            item.str.trim() !== ""
        )
        .map(item => {

          const transform =
            item.transform;


          return {

            text:
              item.str,

            x:
              transform[4],

            y:
              transform[5],

            width:
              item.width || 0,

            height:
              item.height || 0

          };

        });


    /*
    -----------------------------------------------------
    RECONSTRUCT PAGE
    -----------------------------------------------------
    */

    const pageText =
      reconstructPageText(
        items
      );


    completeText +=
      `\n--- PAGE ${pageNumber} ---\n\n`;


    completeText +=
      pageText;


    completeText +=
      "\n";

  }


  /*
  =======================================================
  DEBUG
  =======================================================
  */

  console.log(
    "========== FORMATTED PDF TEXT =========="
  );


  console.log(
    completeText
  );


  console.log(
    "========== END FORMATTED PDF TEXT =========="
  );


  return completeText;

}


/*
=========================================================
RECONSTRUCT PAGE
=========================================================
*/

function reconstructPageText(items) {

  if (
    !items ||
    items.length === 0
  ) {

    return "";

  }


  /*
  -------------------------------------------------------
  SORT ITEMS
  -------------------------------------------------------
  */

  const sortedItems =
    [...items].sort(
      (a, b) => {

        const yDifference =
          b.y - a.y;


        if (
          Math.abs(yDifference) < 3
        ) {

          return a.x - b.x;

        }


        return yDifference;

      }
    );


  /*
  -------------------------------------------------------
  GROUP BY VISUAL LINE
  -------------------------------------------------------
  */

  const lines = [];

  const Y_TOLERANCE = 3;


  sortedItems.forEach(item => {

    let line = null;


    for (
      const existingLine of lines
    ) {

      if (
        Math.abs(
          existingLine.y - item.y
        ) <= Y_TOLERANCE
      ) {

        line =
          existingLine;

        break;

      }

    }


    if (line) {

      line.items.push(item);

    } else {

      lines.push({

        y:
          item.y,

        items:
          [item]

      });

    }

  });


  /*
  -------------------------------------------------------
  SORT LINES TOP TO BOTTOM
  -------------------------------------------------------
  */

  lines.sort(
    (a, b) =>
      b.y - a.y
  );


  /*
  -------------------------------------------------------
  CREATE TEXT
  -------------------------------------------------------
  */

  const output = [];


  let previousY = null;


  lines.forEach(line => {

    line.items.sort(
      (a, b) =>
        a.x - b.x
    );


    /*
    Add blank line when there is
    a larger vertical gap.
    */

    if (
      previousY !== null
    ) {

      const verticalGap =
        previousY - line.y;


      if (
        verticalGap > 15
      ) {

        output.push("");

      }

    }


    let lineText = "";

    let previousRight = null;


    line.items.forEach(item => {

      const currentX =
        item.x;


      /*
      ---------------------------------------------------
      PRESERVE HORIZONTAL SPACING
      ---------------------------------------------------
      */

      if (
        previousRight !== null
      ) {

        const horizontalGap =
          currentX -
          previousRight;


        if (
          horizontalGap > 2
        ) {

          const spaces =
            Math.max(
              1,
              Math.round(
                horizontalGap / 4
              )
            );


          lineText +=
            " ".repeat(
              spaces
            );

        }

      }


      lineText +=
        item.text;


      previousRight =
        item.x +
        item.width;

    });


    output.push(
      lineText.trimEnd()
    );


    previousY =
      line.y;

  });


  return output.join("\n");

}