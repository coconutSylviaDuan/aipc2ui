import React from "react";

interface CodeEditorProps {
  code: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  height?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ code, onChange, readOnly = false, height }) => {
  const lines = code.split("\n");

  return (
    <div
      className="flex bg-slate-50 min-h-0 overflow-hidden"
      style={height ? { height } : undefined}
    >
      <div className="w-10 flex-shrink-0 bg-slate-100 border-r border-outline-variant text-[11px] text-on-surface-variant/50 py-md pl-2 pr-2 text-right select-none mono-font leading-[1.5]">
        {lines.map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        value={code}
        onChange={(e) => onChange?.(e.target.value)}
        readOnly={readOnly}
        className="flex-1 p-md mono-font text-[11px] text-secondary leading-[1.5] resize-none focus:outline-none min-h-0"
        spellCheck={false}
      />
    </div>
  );
};

export default CodeEditor;
