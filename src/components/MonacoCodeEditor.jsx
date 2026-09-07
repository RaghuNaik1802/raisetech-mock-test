import Editor from "@monaco-editor/react";


function MonacoCodeEditor({
  value = "",
  onChange,
  language = "java",
  height = "400px"
}) {


  /*
  =====================================================
  EDITOR CHANGE
  =====================================================
  */

  function handleEditorChange(newValue) {

    if (onChange) {

      onChange(
        newValue || ""
      );

    }

  }


  /*
  =====================================================
  JAVA METHOD DATABASE
  =====================================================
  */

  const javaMethods = {

    String: [

      ["charAt", "charAt(int index)", "Returns the character at the specified index."],
      ["compareTo", "compareTo(String anotherString)", "Compares two strings."],
      ["compareToIgnoreCase", "compareToIgnoreCase(String str)", "Compares strings ignoring case."],
      ["contains", "contains(CharSequence sequence)", "Checks whether the string contains a sequence."],
      ["endsWith", "endsWith(String suffix)", "Checks whether the string ends with a suffix."],
      ["equals", "equals(Object anotherObject)", "Compares two strings."],
      ["equalsIgnoreCase", "equalsIgnoreCase(String anotherString)", "Compares strings ignoring case."],
      ["indexOf", "indexOf(String str)", "Returns the index of the first occurrence."],
      ["isEmpty", "isEmpty()", "Checks whether the string is empty."],
      ["lastIndexOf", "lastIndexOf(String str)", "Returns the index of the last occurrence."],
      ["length", "length()", "Returns the length of the string."],
      ["replace", "replace(char oldChar, char newChar)", "Replaces characters."],
      ["replaceAll", "replaceAll(String regex, String replacement)", "Replaces matching substrings."],
      ["replaceFirst", "replaceFirst(String regex, String replacement)", "Replaces the first matching substring."],
      ["split", "split(String regex)", "Splits the string."],
      ["startsWith", "startsWith(String prefix)", "Checks whether the string starts with a prefix."],
      ["substring", "substring(int beginIndex)", "Returns part of the string."],
      ["toCharArray", "toCharArray()", "Converts string to character array."],
      ["toLowerCase", "toLowerCase()", "Converts string to lowercase."],
      ["toUpperCase", "toUpperCase()", "Converts string to uppercase."],
      ["trim", "trim()", "Removes leading and trailing spaces."]

    ],


    StringBuilder: [

      ["append", "append(Object obj)", "Appends data to the StringBuilder."],
      ["charAt", "charAt(int index)", "Returns character at index."],
      ["delete", "delete(int start, int end)", "Deletes characters."],
      ["deleteCharAt", "deleteCharAt(int index)", "Deletes one character."],
      ["insert", "insert(int offset, Object obj)", "Inserts data."],
      ["length", "length()", "Returns length."],
      ["replace", "replace(int start, int end, String str)", "Replaces characters."],
      ["reverse", "reverse()", "Reverses the sequence."],
      ["setCharAt", "setCharAt(int index, char ch)", "Changes a character."],
      ["substring", "substring(int start)", "Returns a substring."],
      ["toString", "toString()", "Converts to String."]

    ],


    Math: [

      ["abs", "abs(double a)", "Returns absolute value."],
      ["ceil", "ceil(double a)", "Rounds upward."],
      ["floor", "floor(double a)", "Rounds downward."],
      ["max", "max(double a, double b)", "Returns maximum."],
      ["min", "min(double a, double b)", "Returns minimum."],
      ["pow", "pow(double a, double b)", "Returns a raised to a power."],
      ["random", "random()", "Returns a random number."],
      ["round", "round(double a)", "Rounds a number."],
      ["sqrt", "sqrt(double a)", "Returns square root."]

    ],


    Arrays: [

      ["binarySearch", "binarySearch(array, key)", "Searches a sorted array."],
      ["copyOf", "copyOf(array, newLength)", "Copies an array."],
      ["equals", "equals(array1, array2)", "Compares arrays."],
      ["fill", "fill(array, value)", "Fills an array."],
      ["sort", "sort(array)", "Sorts an array."],
      ["toString", "toString(array)", "Converts array to String."]

    ],


    ArrayList: [

      ["add", "add(E element)", "Adds an element."],
      ["addAll", "addAll(Collection c)", "Adds another collection."],
      ["clear", "clear()", "Removes all elements."],
      ["contains", "contains(Object o)", "Checks whether element exists."],
      ["get", "get(int index)", "Returns element at index."],
      ["indexOf", "indexOf(Object o)", "Returns element index."],
      ["isEmpty", "isEmpty()", "Checks whether list is empty."],
      ["remove", "remove(int index)", "Removes element."],
      ["set", "set(int index, E element)", "Replaces element."],
      ["size", "size()", "Returns list size."],
      ["toArray", "toArray()", "Converts list to array."]

    ],


    LinkedList: [

      ["add", "add(E element)", "Adds an element."],
      ["addFirst", "addFirst(E element)", "Adds element at beginning."],
      ["addLast", "addLast(E element)", "Adds element at end."],
      ["clear", "clear()", "Removes all elements."],
      ["contains", "contains(Object o)", "Checks whether element exists."],
      ["get", "get(int index)", "Returns element."],
      ["getFirst", "getFirst()", "Returns first element."],
      ["getLast", "getLast()", "Returns last element."],
      ["remove", "remove(int index)", "Removes element."],
      ["removeFirst", "removeFirst()", "Removes first element."],
      ["removeLast", "removeLast()", "Removes last element."],
      ["size", "size()", "Returns size."]

    ],


    HashSet: [

      ["add", "add(E element)", "Adds an element."],
      ["clear", "clear()", "Removes all elements."],
      ["contains", "contains(Object o)", "Checks whether element exists."],
      ["isEmpty", "isEmpty()", "Checks whether set is empty."],
      ["remove", "remove(Object o)", "Removes an element."],
      ["size", "size()", "Returns set size."]

    ],


    HashMap: [

      ["clear", "clear()", "Removes all entries."],
      ["containsKey", "containsKey(Object key)", "Checks whether key exists."],
      ["containsValue", "containsValue(Object value)", "Checks whether value exists."],
      ["get", "get(Object key)", "Returns value for key."],
      ["isEmpty", "isEmpty()", "Checks whether map is empty."],
      ["keySet", "keySet()", "Returns all keys."],
      ["put", "put(K key, V value)", "Adds key-value pair."],
      ["remove", "remove(Object key)", "Removes entry."],
      ["size", "size()", "Returns map size."],
      ["values", "values()", "Returns all values."]

    ],


    Collections: [

      ["sort", "sort(list)", "Sorts a list."],
      ["reverse", "reverse(list)", "Reverses a list."],
      ["shuffle", "shuffle(list)", "Randomly rearranges a list."],
      ["max", "max(collection)", "Returns maximum."],
      ["min", "min(collection)", "Returns minimum."],
      ["frequency", "frequency(collection, object)", "Counts occurrences."]

    ],


    Character: [

      ["isDigit", "isDigit(char ch)", "Checks whether character is digit."],
      ["isLetter", "isLetter(char ch)", "Checks whether character is letter."],
      ["isLetterOrDigit", "isLetterOrDigit(char ch)", "Checks whether character is letter or digit."],
      ["isLowerCase", "isLowerCase(char ch)", "Checks lowercase."],
      ["isUpperCase", "isUpperCase(char ch)", "Checks uppercase."],
      ["isWhitespace", "isWhitespace(char ch)", "Checks whitespace."],
      ["toLowerCase", "toLowerCase(char ch)", "Converts to lowercase."],
      ["toUpperCase", "toUpperCase(char ch)", "Converts to uppercase."]

    ],


    Integer: [

      ["parseInt", "parseInt(String s)", "Converts String to int."],
      ["compare", "compare(int x, int y)", "Compares two integers."],
      ["max", "max(int a, int b)", "Returns maximum."],
      ["min", "min(int a, int b)", "Returns minimum."],
      ["toString", "toString(int i)", "Converts integer to String."]

    ],


    Double: [

      ["parseDouble", "parseDouble(String s)", "Converts String to double."],
      ["isNaN", "isNaN(double v)", "Checks NaN."],
      ["isInfinite", "isInfinite(double v)", "Checks infinity."],
      ["toString", "toString(double d)", "Converts double to String."]

    ],


    System: [

      ["currentTimeMillis", "currentTimeMillis()", "Returns current time."],
      ["nanoTime", "nanoTime()", "Returns high-resolution time."],
      ["gc", "gc()", "Suggests garbage collection."]

    ],


    Scanner: [

      ["next", "next()", "Reads next token."],
      ["nextLine", "nextLine()", "Reads next line."],
      ["nextInt", "nextInt()", "Reads an integer."],
      ["nextDouble", "nextDouble()", "Reads a double."],
      ["hasNext", "hasNext()", "Checks whether another token exists."],
      ["hasNextInt", "hasNextInt()", "Checks whether next token is integer."],
      ["close", "close()", "Closes scanner."]

    ]

  };


  /*
  =====================================================
  JAVA KEYWORDS / CLASS SUGGESTIONS
  =====================================================
  */

  const javaKeywords = [

    ["public class", "public class ${1:Main} {\n\t$0\n}", "Create Java class"],

    ["main method", "public static void main(String[] args) {\n\t$0\n}", "Java main method"],

    ["for loop", "for (int ${1:i} = 0; ${1:i} < ${2:length}; ${1:i}++) {\n\t$0\n}", "For loop"],

    ["while loop", "while (${1:condition}) {\n\t$0\n}", "While loop"],

    ["if statement", "if (${1:condition}) {\n\t$0\n}", "If statement"],

    ["else statement", "else {\n\t$0\n}", "Else statement"],

    ["switch statement", "switch (${1:value}) {\n\tcase ${2:1}:\n\t\t$0\n\t\tbreak;\n}", "Switch statement"],

    ["try catch", "try {\n\t$0\n} catch (Exception e) {\n\t\n}", "Try catch block"],

    ["Scanner", "Scanner", "Java Scanner class"],

    ["String", "String", "Java String class"],

    ["StringBuilder", "StringBuilder", "Java StringBuilder class"],

    ["ArrayList", "ArrayList", "Java ArrayList class"],

    ["LinkedList", "LinkedList", "Java LinkedList class"],

    ["HashSet", "HashSet", "Java HashSet class"],

    ["HashMap", "HashMap", "Java HashMap class"],

    ["Arrays", "Arrays", "Java Arrays class"],

    ["Collections", "Collections", "Java Collections class"],

    ["Character", "Character", "Java Character class"],

    ["Integer", "Integer", "Java Integer class"],

    ["Double", "Double", "Java Double class"],

    ["Math", "Math", "Java Math class"],

    ["System", "System", "Java System class"]

  ];


  /*
  =====================================================
  CREATE COMPLETION ITEMS
  =====================================================
  */

  function createCompletionItems(
    monaco,
    items
  ) {

    return items.map(
      item => ({

        label:
          item[0],

        kind:
          monaco.languages.CompletionItemKind.Method,

        insertText:
          item[1],

        insertTextRules:
          monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,

        documentation:
          item[2]

      })
    );

  }


  /*
  =====================================================
  JAVA COMPLETION PROVIDER
  =====================================================
  */

  function registerJavaSuggestions(
    monaco
  ) {

    monaco.languages.registerCompletionItemProvider(
      "java",
      {

        triggerCharacters: [
          "."
        ],


        provideCompletionItems: function (
          model,
          position
        ) {

          /*
          ============================================
          GET CURRENT LINE
          ============================================
          */

          const lineText =
            model.getLineContent(
              position.lineNumber
            );


          /*
          ============================================
          TEXT BEFORE CURSOR
          ============================================
          */

          const textBeforeCursor =
            lineText.substring(
              0,
              position.column - 1
            );


          /*
          ============================================
          CHECK WORD BEFORE DOT
          ============================================
          */

          const match =
            textBeforeCursor.match(
              /([A-Za-z_][A-Za-z0-9_]*)\.\s*$/
            );


          let suggestions = [];


          /*
          ============================================
          CLASS / OBJECT DETECTED
          ============================================
          */

          if (match) {

            const objectName =
              match[1];


            /*
            ------------------------------------------
            DIRECT CLASS MATCH
            ------------------------------------------
            */

            if (
              javaMethods[
                objectName
              ]
            ) {

              suggestions =
                createCompletionItems(
                  monaco,
                  javaMethods[
                    objectName
                  ]
                );

            }

          }


          /*
          ============================================
          NO DOT - GENERAL JAVA SUGGESTIONS
          ============================================
          */

          if (
            suggestions.length === 0
          ) {

            suggestions =
              javaKeywords.map(
                item => ({

                  label:
                    item[0],

                  kind:
                    item[0].includes("class")
                      ? monaco.languages.CompletionItemKind.Class
                      : monaco.languages.CompletionItemKind.Keyword,

                  insertText:
                    item[1],

                  insertTextRules:
                    monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,

                  documentation:
                    item[2]

                })
              );

          }


          return {

            suggestions:
              suggestions

          };

        }

      }
    );

  }


  /*
  =====================================================
  PYTHON
  =====================================================
  */

  function registerPythonSuggestions(
    monaco
  ) {

    monaco.languages.registerCompletionItemProvider(
      "python",
      {

        triggerCharacters: [
          "."
        ],


        provideCompletionItems: function () {

          const suggestions = [

            {
              label: "print",
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "print(${1})",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Print output"
            },

            {
              label: "len",
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "len(${1})",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Return length"
            },

            {
              label: "range",
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "range(${1})",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Generate range"
            },

            {
              label: "for loop",
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: "for ${1:item} in ${2:items}:\n\t$0",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Python for loop"
            },

            {
              label: "if statement",
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: "if ${1:condition}:\n\t$0",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Python if statement"
            },

            {
              label: "def",
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "def ${1:function_name}(${2}):\n\t$0",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Python function"
            }

          ];


          return {
            suggestions
          };

        }

      }
    );

  }


  /*
  =====================================================
  JAVASCRIPT
  =====================================================
  */

  function registerJavaScriptSuggestions(
    monaco
  ) {

    monaco.languages.registerCompletionItemProvider(
      "javascript",
      {

        triggerCharacters: [
          "."
        ],


        provideCompletionItems: function () {

          const suggestions = [

            {
              label: "console.log",
              kind: monaco.languages.CompletionItemKind.Method,
              insertText: "console.log(${1});",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Print output"
            },

            {
              label: "function",
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "function ${1:name}(${2}) {\n\t$0\n}",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "Create function"
            },

            {
              label: "for loop",
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: "for (let ${1:i} = 0; ${1:i} < ${2:length}; ${1:i}++) {\n\t$0\n}",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: "For loop"
            }

          ];


          return {
            suggestions
          };

        }

      }
    );

  }


  /*
  =====================================================
  EDITOR MOUNT
  =====================================================
  */

  function handleEditorDidMount(
    editor,
    monaco
  ) {

    registerJavaSuggestions(
      monaco
    );

    registerPythonSuggestions(
      monaco
    );

    registerJavaScriptSuggestions(
      monaco
    );

  }


  /*
  =====================================================
  RETURN EDITOR
  =====================================================
  */

  return (

    <div className="monaco-editor-wrapper">


      {/* ===============================================
          EDITOR HEADER
      =============================================== */}

      <div className="editor-header">

        <span>
          Code Editor
        </span>


        <span className="editor-language">

          {language.toUpperCase()}

        </span>

      </div>


      {/* ===============================================
          MONACO
      =============================================== */}

      <Editor

        height={
          height
        }

        language={
          language
        }

        theme="vs-dark"

        value={
          value
        }

        onChange={
          handleEditorChange
        }

        onMount={
          handleEditorDidMount
        }


        options={{

          minimap: {
            enabled: false
          },

          fontSize: 14,

          lineNumbers: "on",

          automaticLayout: true,

          wordWrap: "on",

          scrollBeyondLastLine: false,

          tabSize: 4,

          insertSpaces: true,

          suggestOnTriggerCharacters:
            true,

          quickSuggestions:
            true,

          acceptSuggestionOnEnter:
            "on",

          suggestSelection:
            "first",

          parameterHints: {
            enabled: true
          },

          folding:
            true,

          bracketPairColorization: {
            enabled: true
          },

          autoClosingBrackets:
            "always",

          autoClosingQuotes:
            "always"

        }}

      />

    </div>

  );

}


export default MonacoCodeEditor;