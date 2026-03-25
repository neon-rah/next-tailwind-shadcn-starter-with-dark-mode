"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Highlight, themes } from "prism-react-renderer";
import type { Language } from "prism-react-renderer";
import { useTheme } from "next-themes";

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
}

export function CodeBlock({ code, language = "tsx", className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { resolvedTheme } = useTheme();
  // Use useSyncExternalStore to detect client-side mount without triggering
  // the setState-in-effect lint rule.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine which theme to use. vsDark and github/vsLight are excellent and modern.
  const currentTheme = resolvedTheme === "light" ? themes.github : themes.vsDark;

  return (
    <div className={cn("relative group rounded-lg overflow-hidden bg-zinc-50 dark:bg-neutral-950 border border-zinc-200 dark:border-neutral-800 w-full min-w-0", className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-100 dark:bg-neutral-900 border-b border-zinc-200 dark:border-neutral-800">
        <span className="text-xs font-mono text-zinc-500 dark:text-neutral-400">{language}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 dark:text-neutral-400 dark:hover:text-neutral-50 dark:hover:bg-neutral-800"
          onClick={copyToClipboard}
        >
          {copied ? <Check className="h-3 w-3 text-green-600 dark:text-green-500" /> : <Copy className="h-3 w-3" />}
          <span className="sr-only">Copy code</span>
        </Button>
      </div>
      <div className="p-4 overflow-x-auto max-w-full">
        {mounted ? (
          <Highlight theme={currentTheme} code={code} language={language as Language}>
            {({ className: highlightClass, style, tokens, getLineProps, getTokenProps }) => (
              <pre className={cn("text-sm font-mono whitespace-pre", highlightClass)} style={{ ...style, backgroundColor: 'transparent' }}>
                <code className="block w-max min-w-full">
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </code>
              </pre>
            )}
          </Highlight>
        ) : (
          <pre className="text-sm font-mono text-zinc-800 dark:text-neutral-300 whitespace-pre">
            <code className="block w-max min-w-full">{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}

