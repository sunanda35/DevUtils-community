"use client";

import { useState, useCallback, useMemo } from "react";
import { Copy, Check, RotateCcw, FileText, Type, Hash, AlignLeft } from "lucide-react";

// ─── Word Counter — Example Tool ────────────────────────────────────
//
// A complete, working example of a DevUtils tool.
// Use this as reference for building your own tool.

interface TextStats {
    characters: number;
    charactersNoSpaces: number;
    words: number;
    sentences: number;
    paragraphs: number;
    lines: number;
    readingTime: string;
    speakingTime: string;
}

function analyzeText(text: string): TextStats {
    if (!text.trim()) {
        return {
            characters: 0, charactersNoSpaces: 0, words: 0,
            sentences: 0, paragraphs: 0, lines: 0,
            readingTime: "0 sec", speakingTime: "0 sec",
        };
    }

    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length;
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
    const lines = text.split("\n").length;

    const readMinutes = Math.ceil(words / 200);
    const speakMinutes = Math.ceil(words / 130);

    const readingTime = readMinutes < 1 ? `${Math.ceil(words / 200 * 60)} sec` : `${readMinutes} min`;
    const speakingTime = speakMinutes < 1 ? `${Math.ceil(words / 130 * 60)} sec` : `${speakMinutes} min`;

    return { characters, charactersNoSpaces, words, sentences, paragraphs, lines, readingTime, speakingTime };
}

export default function WordCounterPage() {
    const [text, setText] = useState("");
    const [copied, setCopied] = useState(false);

    const stats = useMemo(() => analyzeText(text), [text]);

    const handleCopy = useCallback(async () => {
        const summary = Object.entries(stats)
            .map(([k, v]) => `${k}: ${v}`)
            .join("\n");
        await navigator.clipboard.writeText(summary);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [stats]);

    const handleClear = useCallback(() => setText(""), []);

    // Stat card data
    const statCards: { label: string; value: string | number; icon: typeof Type; color: string }[] = [
        { label: "Words", value: stats.words, icon: Type, color: "text-indigo-500" },
        { label: "Characters", value: stats.characters, icon: Hash, color: "text-emerald-500" },
        { label: "Sentences", value: stats.sentences, icon: AlignLeft, color: "text-amber-500" },
        { label: "Paragraphs", value: stats.paragraphs, icon: FileText, color: "text-pink-500" },
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-4">

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {statCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div key={card.label} className="bg-white dark:bg-gray-900/70 rounded-2xl border border-gray-200 dark:border-gray-700/70 shadow-sm p-4">
                            <div className="flex items-center gap-2 mb-1">
                                <Icon size={14} className={card.color} />
                                <span className="text-[11px] font-semibold uppercase text-gray-400 tracking-wider">{card.label}</span>
                            </div>
                            <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{card.value.toLocaleString()}</div>
                        </div>
                    );
                })}
            </div>

            {/* Input area */}
            <div className="bg-white dark:bg-gray-900/70 rounded-2xl border border-gray-200 dark:border-gray-700/70 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider">Text Input</span>
                    <div className="flex items-center gap-2">
                        <button onClick={handleCopy} disabled={!text}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-40">
                            {copied ? <Check size={10} className="text-emerald-500" /> : <Copy size={10} />}
                            {copied ? "Copied" : "Copy Stats"}
                        </button>
                        <button onClick={handleClear} disabled={!text}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-40">
                            <RotateCcw size={10} />
                            Clear
                        </button>
                    </div>
                </div>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Start typing or paste your text here..."
                    className="w-full h-56 px-4 py-3 bg-transparent text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none resize-none"
                />
            </div>

            {/* Detailed stats */}
            <div className="bg-white dark:bg-gray-900/70 rounded-2xl border border-gray-200 dark:border-gray-700/70 shadow-sm p-4">
                <div className="text-[11px] font-semibold uppercase text-gray-400 tracking-wider mb-3">Details</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-6 text-sm">
                    {[
                        { label: "Characters (no spaces)", value: stats.charactersNoSpaces },
                        { label: "Lines", value: stats.lines },
                        { label: "Reading time", value: stats.readingTime },
                        { label: "Speaking time", value: stats.speakingTime },
                    ].map((item) => (
                        <div key={item.label} className="flex justify-between sm:flex-col sm:gap-0.5">
                            <span className="text-gray-500 dark:text-gray-400">{item.label}</span>
                            <span className="font-semibold text-gray-800 dark:text-gray-200">{item.value.toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
