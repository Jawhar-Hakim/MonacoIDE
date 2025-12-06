import { Box } from "@chakra-ui/react";
import { Editor } from "@monaco-editor/react";
import { useRef, useState } from "react";
import LanguageSelector from "./LanguageSelector";
import { CODE_SNIPPETS } from "../constants";

const CodeEditor = () => {
  const [value, setValue] = useState("");
  const editorRef = useRef();
  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };
  const [language, setLanguage] = useState("javascript");
  const onSelect = (language) => {
    setLanguage(language);
    setValue(CODE_SNIPPETS[language]);
  };
  return (
    <Box>
      <LanguageSelector language={language} onSelect={onSelect} />
      <Editor
        height={"75vh"}
        theme="vs-dark"
        language={language}
        defaultValue="//Hello World!"
        value={value}
        onChange={(value) => setValue(value)}
        onMount={onMount}
      />
    </Box>
  );
};

export default CodeEditor;
