# Contributing to DevUtils

Thank you for your interest in contributing a tool to DevUtils! This guide walks you through the process from idea to accepted PR.

## Before You Start

1. **Check existing tools** at [devutils.lol/tools](https://devutils.lol/tools) to avoid duplicates
2. **Check open issues** for tools already in discussion
3. **Open an issue first** if you're unsure — we'll give feedback before you write code

## Development Guidelines

### Technical Requirements

- **Framework:** Next.js 15 (App Router) with React 19
- **Styling:** Tailwind CSS v4 — use utility classes only, no inline styles
- **Icons:** `lucide-react` — do not add other icon libraries
- **Language:** TypeScript (strict mode)
- **Privacy:** All processing must happen client-side. No external API calls.

### Performance Standards

- **Web Workers:** For heavy computation (parsing, conversion, compression), use Web Workers to keep the UI responsive
- **Code-splitting:** Your tool is automatically lazy-loaded via `next/dynamic`
- **No heavy deps:** Discuss in your issue first if you need to add a dependency > 50KB

### Code Style

```tsx
// ✅ Good: Clean, typed, self-contained
"use client";
import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";

export default function MyToolPage() {
    const [value, setValue] = useState("");
    // ...
}

// ❌ Bad: No default export, no "use client"
export function MyToolPage() { }

// ❌ Bad: External API call
const res = await fetch("https://api.example.com/convert");

// ❌ Bad: Non-Lucide icons
import { FaGithub } from "react-icons/fa";
```

### Dark Mode

Every element must look good in both light and dark mode:

```tsx
// ✅ Always pair light/dark
<div className="bg-white dark:bg-gray-900/70 text-gray-800 dark:text-gray-200">

// ❌ Missing dark variant
<div className="bg-white text-gray-800">
```

### Responsive Design

All tools must work on mobile (360px+) through desktop:

```tsx
// ✅ Mobile-first responsive
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

// ✅ Stack on mobile, row on desktop
<div className="flex flex-col sm:flex-row gap-3">
```

## File Structure

Your PR should contain:

```
your-tool-name/
├── yourToolPage.tsx        ← Main component (required)
├── _util/                  ← Private utilities (optional)
│   ├── helpers.ts
│   └── worker.ts           ← Web Worker if needed
└── README.md               ← Brief description (optional)
```

Plus a filled-out `TOOL_SUBMISSION.md` in the repo root.

## Submission Checklist

Before opening your PR, verify:

- [ ] Component uses `"use client"` directive
- [ ] Component has `export default`
- [ ] All processing is client-side (no external API calls)
- [ ] Dark mode works (test with `dark` class on `<html>`)
- [ ] Mobile responsive (test at 360px width)
- [ ] Uses `lucide-react` icons only
- [ ] No `console.log` left in code
- [ ] `TOOL_SUBMISSION.md` is filled out completely
- [ ] Tool folder name is kebab-case

## Review Process

1. **Submit PR** with your tool folder + `TOOL_SUBMISSION.md`
2. **Automated checks** — we verify the build passes
3. **Code review** — we review for quality, security, and UX
4. **Design feedback** — we may suggest UI improvements
5. **Integration** — we register your tool in the main site
6. **Ship it** — your tool goes live, attributed to you 🚀

Average review time: **2-5 days**

## Questions?

- **Discord:** [discord.gg/64UmmYda8M](https://discord.gg/64UmmYda8M)
- **Twitter/X:** [@0xSunanda](https://x.com/0xSunanda)
- **Issues:** Open one here — we respond fast
