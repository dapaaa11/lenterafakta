'use client';

import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import type { FactCheck } from '@/types/database';
import { buildWhatsAppShareText } from '@/lib/utils';

interface CopyShareButtonProps {
  item: FactCheck;
}

export default function CopyShareButton({ item }: CopyShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const getShareText = () => {
    const pageUrl =
      typeof window !== 'undefined' ? window.location.href : undefined;
    return buildWhatsAppShareText(item, pageUrl);
  };

  const handleCopy = async () => {
    const text = getShareText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback jika clipboard API dibatasi
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(getShareText());
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={handleWhatsAppShare}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
      >
        <Share2 className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Bagikan ke WhatsApp</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
      >
        {copied ? (
          <>
            <Check className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <span className="text-emerald-800">Ringkasan Disalin!</span>
          </>
        ) : (
          <>
            <Copy className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Salin Teks Klarifikasi</span>
          </>
        )}
      </button>
    </div>
  );
}
