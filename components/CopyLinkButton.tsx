"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export function CopyLinkButton({ label = "复制本页链接" }: { label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-brand-card px-3.5 py-1.5 text-xs font-medium text-brand-ink transition hover:border-brand-gold hover:text-brand-gold"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-brand-emerald" />
          已复制链接
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5" />
          {label}
        </>
      )}
    </button>
  );
}
