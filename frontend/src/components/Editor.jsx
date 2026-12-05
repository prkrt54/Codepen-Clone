import MonacoEditor from '@monaco-editor/react'

const Editor = ({ language, value, onChange }) => {
  const handleChange = (nextValue) => {
    onChange(nextValue ?? "");
  };

  return (
    <div className="h-full min-h-0 w-full overflow-hidden bg-[#0b1020]">
      <MonacoEditor
        height="100%"
        language={language}
        theme="vs-dark"
        value={value}
        onChange={handleChange}
        options={{
          automaticLayout: true,
          autoIndent: "full",
          bracketPairColorization: { enabled: true },
          lineNumbers: "on",
          matchBrackets: "always",
          minimap: { enabled: false },
          quickSuggestions: true,
          scrollBeyondLastLine: false,
          suggestOnTriggerCharacters: true,
          tabSize: 2,
          wordWrap: "on"
        }}
      />
    </div>
  );
}

export default Editor;
