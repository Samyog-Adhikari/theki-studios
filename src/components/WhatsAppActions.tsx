import { useCallback, useEffect, useRef, useState } from 'react';
import type { PackageDetails } from '../content/booking';
import { packageChat, type ChatDraft } from '../lib/whatsapp';

export function useWhatsAppDraft() {
  const [draft, setDraft] = useState<ChatDraft | null>(null);
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  function open(next: ChatDraft) {
    if (timer.current !== null) return;
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setOpening(false);
    }, 2000);
    setOpening(true);
    setDraft(next);
    // Noopener can return null even when the tab opens. Always show the recovery actions.
    try {
      window.open(next.primary, '_blank', 'noopener');
    } catch {
      // The same visible links also cover browsers that throw when blocking a popup.
    }
  }

  const clear = useCallback(() => setDraft(null), []);
  return { draft, opening, open, clear };
}

export function WhatsAppRecovery({ draft, packageBooking = false }: { draft: ChatDraft; packageBooking?: boolean }) {
  const [copyStatus, setCopyStatus] = useState('');
  const [showText, setShowText] = useState(false);
  const text = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!showText) return;
    text.current?.focus();
    text.current?.select();
  }, [showText]);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft.message);
      setCopyStatus('Message copied.');
      setShowText(false);
    } catch {
      setShowText(true);
      setCopyStatus('Select and copy the message below.');
    }
  }

  return (
    <div className="theki-whatsapp-recovery">
      <p role="status">Opening WhatsApp… If it didn’t open, tap below.</p>
      {draft.shortened && <p>Some text was shortened to fit the WhatsApp link. Your form still holds the full text.</p>}
      <div className="theki-recovery-actions">
        <a className="theki-button" href={draft.primary} target="_blank" rel="noopener noreferrer">{packageBooking ? 'Tap to open WhatsApp' : 'Open WhatsApp'}</a>
        <button type="button" className="theki-text-action" onClick={copyMessage}>Copy message</button>
        <a className="theki-text-action" href={draft.fallback} target="_blank" rel="noopener noreferrer">Alternative WhatsApp link</a>
      </div>
      <p className="theki-copy-status" role="status">{copyStatus}</p>
      {showText && <textarea ref={text} className="theki-copy-text" readOnly value={draft.message} aria-label="WhatsApp message to copy" rows={5} />}
    </div>
  );
}

export function PackageBooking({ plan, date }: { plan: PackageDetails; date: string }) {
  const chat = useWhatsAppDraft();
  return (
    <>
      <button type="button" className="theki-button" disabled={chat.opening} onClick={() => chat.open(packageChat(plan, date))}>
        {chat.opening ? 'Opening WhatsApp…' : `Choose ${plan.name}`}
      </button>
      {chat.draft && <WhatsAppRecovery key={chat.draft.primary} draft={chat.draft} packageBooking />}
    </>
  );
}
