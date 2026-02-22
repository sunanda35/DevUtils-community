"use client";

import { useState, useCallback } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";

// ─── Tool Starter Template ──────────────────────────────────────────
//
// This is a minimal template for a DevUtils tool.
// Replace everything below with your actual tool logic and UI.
//
// Guidelines:
//   1. Must be "use client" (this is a client component)
//   2. Must export default
//   3. All processing happens in the browser
//   4. Support dark mode with dark: prefixes
//   5. Use the card pattern below for consistent look
//   6. Use lucide-react for icons

export default function ToolStarterPage() {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [copied, setCopied] = useState(false);

    // ─── Your tool logic ────────────────────────────────────────

    const processInput = useCallback((value: string) => {
        setInput(value);
        // TODO: Replace with your actual processing logic
        setOutput(value.toUpperCase());
    }, []);

    const handleCopy = useCallback(async () => {
        if (!output) return;
        await navigator.clipboard.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [output]);

    const handleClear = useCallback(() => {
        setInput("");
        setOutput("");
    }, []);

    // ─── Render ─────────────────────────────────────────────────

    return (
        <div className="max-w-5xl mx-auto space-y-4">

            {/* Input Card */}
            <div className="bg-white dark:bg-gray-900/70 rounded-2xl border border-gray-200 dark:border-gray-700/70 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider">Input</span>
                    <button
                        onClick={handleClear}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        <RotateCcw size={10} />
                        Clear
                    </button>
                </div>
                <textarea
                    value={input}
                    onChange={(e) => processInput(e.target.value)}
                    placeholder="Paste or type your input here..."
                    className="w-full h-40 px-4 py-3 bg-transparent text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none resize-none font-mono"
                />
            </div>

            {/* Output Card */}
            <div className="bg-white dark:bg-gray-900/70 rounded-2xl border border-gray-200 dark:border-gray-700/70 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider">Output</span>
                    <button
                        onClick={handleCopy}
                        disabled={!output}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        {copied ? <Check size={10} className="text-emerald-500" /> : <Copy size={10} />}
                        {copied ? "Copied" : "Copy"}
                    </button>
                </div>
                <div className="px-4 py-3 min-h-[100px]">
                    {output ? (
                        <pre className="text-sm text-gray-800 dark:text-gray-200 font-mono whitespace-pre-wrap break-all">
                            {output}
                        </pre>
                    ) : (
                        <p className="text-sm text-gray-400 dark:text-gray-600 italic">
                            Output will appear here...
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
