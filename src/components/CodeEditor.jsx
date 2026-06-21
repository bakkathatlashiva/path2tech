import { useRef } from "react";

const LANG_PLACEHOLDERS = {
    javascript: "// Write your JavaScript here...",
    python: "# Write your Python here...",
    html: "<!-- Write your HTML here -->",
    css: "/* Write your CSS here */",
    sql: "-- Write your SQL query here...",
    c: "// Write your C code here...",
    cpp: "// Write your C++ code here...",
};

export default function CodeEditor({ value, onChange, language = "javascript", readOnly = false, height = "300px" }) {
    const textareaRef = useRef(null);

    const handleKeyDown = (e) => {
        if (readOnly) return;
        const ta = textareaRef.current;

        // Tab → 2 spaces
        if (e.key === "Tab") {
            e.preventDefault();
            const start = ta.selectionStart;
            const end = ta.selectionEnd;
            const newVal = value.substring(0, start) + "  " + value.substring(end);
            onChange(newVal);
            setTimeout(() => { ta.selectionStart = ta.selectionEnd = start + 2; }, 0);
        }

        // Auto-close brackets
        const pairs = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
        if (pairs[e.key] && !readOnly) {
            e.preventDefault();
            const start = ta.selectionStart;
            const end = ta.selectionEnd;
            const selected = value.substring(start, end);
            const newVal = value.substring(0, start) + e.key + selected + pairs[e.key] + value.substring(end);
            onChange(newVal);
            setTimeout(() => { ta.selectionStart = ta.selectionEnd = start + 1 + selected.length; }, 0);
        }

        // Enter → auto-indent
        if (e.key === "Enter") {
            e.preventDefault();
            const start = ta.selectionStart;
            const lines = value.substring(0, start).split("\n");
            const currentLine = lines[lines.length - 1];
            const indent = currentLine.match(/^(\s*)/)[1];
            const extraIndent = /[{(\[]$/.test(currentLine.trimEnd()) ? "  " : "";
            const newVal = value.substring(0, start) + "\n" + indent + extraIndent + value.substring(ta.selectionEnd);
            onChange(newVal);
            setTimeout(() => { ta.selectionStart = ta.selectionEnd = start + 1 + indent.length + extraIndent.length; }, 0);
        }
    };

    const lineCount = (value || "").split("\n").length;

    return (
        <div className="relative flex rounded-xl overflow-hidden border border-border bg-[#1e1e2e] font-mono text-sm" style={{ height }}>
            {/* Line numbers */}
            <div className="select-none bg-[#181825] text-[#6c7086] text-right py-3 px-3 text-xs leading-6 min-w-[2.5rem] overflow-hidden">
                {Array.from({ length: Math.max(lineCount, 10) }, (_, i) => (
                    <div key={i}>{i + 1}</div>
                ))}
            </div>
            {/* Code area */}
            <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => !readOnly && onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                readOnly={readOnly}
                placeholder={LANG_PLACEHOLDERS[language]}
                spellCheck={false}
                autoCapitalize="none"
                autoCorrect="off"
                className="flex-1 resize-none bg-transparent text-[#cdd6f4] caret-white py-3 px-3 text-xs leading-6 focus:outline-none overflow-auto"
                style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace" }}
            />
        </div>
    );
}