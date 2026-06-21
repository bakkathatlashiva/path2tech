import { useState } from "react";
import { api } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Play, Sparkles, Loader2, AlertTriangle, CheckCircle2, RefreshCw } from "lucide-react";

export default function CodeRunner({ code, language, onAIAnalysis }) {
    const [output, setOutput] = useState(null);
    const [running, setRunning] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [error, setError] = useState(null);

    const runCode = () => {
        setError(null);
        if (language === "javascript") {
            runJS();
        } else if (language === "html") {
            // Handled by preview
            setOutput("✅ Live preview updated below.");
        } else {
            simulateRun();
        }
    };

    const runJS = () => {
        setRunning(true);
        const logs = [];
        const originalLog = console.log;
        const originalError = console.error;

        try {
            const sandboxLog = (...args) => logs.push(args.map(a => {
                try { return typeof a === "object" ? JSON.stringify(a, null, 2) : String(a); } catch { return String(a); }
            }).join(" "));

            // eslint-disable-next-line no-new-func
            new Function("console", code)({ log: sandboxLog, error: sandboxLog, warn: sandboxLog, info: sandboxLog });
            setOutput(logs.length > 0 ? logs.join("\n") : "(No output)");
            setError(null);
        } catch (e) {
            setError(e.message);
            setOutput(null);
        } finally {
            setRunning(false);
        }
    };

    const simulateRun = async () => {
        setRunning(true);
        try {
            const res = await api.integrations.Core.InvokeLLM({
                prompt: `Simulate running this ${language} code and show what the output would be. Only show the output (no explanation).
If there are errors, show the error message.

\`\`\`${language}
${code}
\`\`\`

Just return the raw output text, nothing else.`,
            });
            setOutput(res?.trim() || "(No output)");
            setError(null);
        } catch (e) {
            setError("Failed to simulate code execution.");
        }
        setRunning(false);
    };

    const analyzeWithAI = async () => {
        setAnalyzing(true);
        const res = await api.integrations.Core.InvokeLLM({
            prompt: `Analyze this ${language} code for a student:

\`\`\`${language}
${code}
\`\`\`

${error ? `Runtime Error: ${error}` : ""}

Provide:
1. **What the code does** (1 line)
2. **Issues / bugs** (if any)
3. **Improvements** (2-3 specific suggestions)
4. **Time Complexity** (if applicable)
5. **Optimized version** (brief)

Be concise and educational. Use markdown.`,
        });
        onAIAnalysis?.(res);
        setAnalyzing(false);
    };

    return (
        <div className="space-y-2">
            <div className="flex gap-2 flex-wrap">
                <Button onClick={runCode} disabled={running} size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                    {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                    {running ? "Running..." : "Run Code"}
                </Button>
                <Button onClick={analyzeWithAI} disabled={analyzing} variant="outline" size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                    {analyzing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                    {analyzing ? "Analyzing..." : "AI Analyze"}
                </Button>
                <Button onClick={() => { setOutput(null); setError(null); }} variant="ghost" size="sm" className="rounded-xl h-8 text-xs gap-1.5">
                    <RefreshCw className="h-3 w-3" /> Clear
                </Button>
            </div>

            {(output || error) && (
                <div className={`rounded-xl border p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap max-h-40 overflow-auto ${error ? "bg-red-950/30 border-red-800/40 text-red-300" : "bg-[#1e1e2e] border-border text-[#cdd6f4]"
                    }`}>
                    {error ? (
                        <div className="flex items-start gap-2">
                            <AlertTriangle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                            <span>Error: {error}</span>
                        </div>
                    ) : (
                        <div className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{output}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}