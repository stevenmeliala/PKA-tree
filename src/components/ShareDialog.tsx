import { useEffect, useId, useRef, useState } from 'react';
import type { ShareTarget } from '../types/profile';
import {
  BrandWhatsAppIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  ExternalLinkIcon,
  ShareOutIcon,
} from './Icons';

interface ShareDialogProps {
  target: ShareTarget | null;
  onClose: () => void;
}

export function ShareDialog({ target, onClose }: ShareDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (target) {
      setCopied(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [target]);

  // Progressive-enhancement light-dismiss fallback for browsers lacking <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleNativeClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  const handleCopy = async () => {
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback via temporary selection
      const input = document.createElement('input');
      input.value = target.url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (!target || typeof navigator.share !== 'function') return;
    try {
      await navigator.share({
        title: target.title,
        url: target.url,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  const whatsappUrl = target
    ? `https://wa.me/?text=${encodeURIComponent(`${target.title} — ${target.url}`)}`
    : '#';
  const supportsNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleNativeClose}
      className="share-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="flex items-center justify-between border-b border-[var(--dialog-border)] px-5 py-4">
        <div>
          <h1 id={titleId} className="text-[16px] font-bold leading-snug text-[var(--dialog-text)]">
            {target?.subtitle || 'Share link'}
          </h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            aria-label="Close share dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--dialog-text-muted)] transition hover:bg-[var(--dialog-secondary-hover)] hover:text-[var(--dialog-text)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </form>
      </div>

      {target ? (
        <div className="flex flex-col gap-3 p-5">
          <div className="rounded-xl bg-[var(--dialog-surface)] px-4 py-3">
            <p className="text-[14px] font-semibold text-[var(--dialog-text)]">{target.title}</p>
            <p className="mt-1 truncate text-[12px] text-[var(--dialog-text-muted)]">{target.url}</p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--dialog-primary-bg)] px-4 py-3 text-[14px] font-semibold text-[var(--dialog-primary-text)] transition hover:bg-[var(--dialog-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {copied ? (
              <>
                <CheckIcon className="h-4 w-4" />
                <span>Copied to clipboard</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-4 w-4" />
                <span>Copy link</span>
              </>
            )}
          </button>

          <span className="sr-only" aria-live="polite">
            {copied ? 'Link copied to clipboard' : ''}
          </span>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-[var(--dialog-border)] bg-[var(--dialog-secondary-bg)] px-4 py-2.5 text-[14px] font-medium text-[var(--dialog-text)] transition hover:bg-[var(--dialog-secondary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <BrandWhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            {!target.isProfile ? (
              <a
                href={target.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--dialog-border)] bg-[var(--dialog-secondary-bg)] px-4 py-2.5 text-[14px] font-medium text-[var(--dialog-text)] transition hover:bg-[var(--dialog-secondary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <ExternalLinkIcon className="h-4 w-4" />
                <span>Open link</span>
              </a>
            ) : supportsNativeShare ? (
              <button
                type="button"
                onClick={handleNativeShare}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--dialog-border)] bg-[var(--dialog-secondary-bg)] px-4 py-2.5 text-[14px] font-medium text-[var(--dialog-text)] transition hover:bg-[var(--dialog-secondary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <ShareOutIcon className="h-4 w-4" />
                <span>More options</span>
              </button>
            ) : null}
          </div>

          {!target.isProfile && supportsNativeShare ? (
            <button
              type="button"
              onClick={handleNativeShare}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--dialog-border)] bg-[var(--dialog-secondary-bg)] px-4 py-2.5 text-[14px] font-medium text-[var(--dialog-text)] transition hover:bg-[var(--dialog-secondary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <ShareOutIcon className="h-4 w-4" />
              <span>More share options</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
