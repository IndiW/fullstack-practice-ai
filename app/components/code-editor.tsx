"use client";
import { useState, ComponentProps } from "react";
import Editor from "@monaco-editor/react";

const DEFAULT_CODE = `
<!DOCTYPE html>
<html>
  <body>
    <main>
      <h1 id='test'>Hello</h1>
    </main>
    <script>
    document.getElementById('test').style.color = 'red';
    </script>
  </body>
</html>`;

export default function CodeEditor() {
  const [code, setCode] = useState("");
  const handleEditorChange: ComponentProps<typeof Editor>["onChange"] = (
    props,
  ) => {
    if (props) setCode(props);
    else setCode("");
  };
  const options = {
    formatOnType: true,
    formatOnPaste: true,
    autoIndent: "full" as const,
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row w-full gap-2">
        <Editor
          options={options}
          height="40vh"
          theme="vs-dark"
          defaultLanguage="html"
          defaultValue={DEFAULT_CODE}
          onChange={handleEditorChange}
          onMount={() => setCode(DEFAULT_CODE)}
        />
        <iframe
          srcDoc={code}
          className="w-full h-40h border-2 border-gray-600 bg-white"
        />
      </div>
      <div>
        <button>Submit</button>
        <div>Analysis</div>
      </div>
    </div>
  );
}
