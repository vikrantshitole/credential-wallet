import { useState, useEffect, useRef, useCallback } from 'react';
import './SecureDataMask.css';

const AUTO_HIDE_MS = 10_000;

interface SecureDataMaskProps {
  value: string;
  maskedValue: string;
  label?: string;
}

export default function SecureDataMask({
  value,
  maskedValue,
  label = 'sensitive data',
}: SecureDataMaskProps) {
  const [revealed, setRevealed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const hide = useCallback(() => {
    setRevealed(false);
    clearTimer();
  }, [clearTimer]);

  const toggle = useCallback(() => {
    if (revealed) {
      hide();
      return;
    }

    setRevealed(true);
    timerRef.current = setTimeout(hide, AUTO_HIDE_MS);
  }, [revealed, hide]);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  return (
    <div className="secure-mask">
      <span className="secure-mask__value" data-testid="masked-value">
        {revealed ? value : maskedValue}
      </span>

      <button
        className="secure-mask__toggle"
        onClick={toggle}
        aria-pressed={revealed}
        aria-label={revealed ? `Hide ${label}` : `Reveal ${label}`}
      >
        {revealed ? 'Hide' : 'Tap to Reveal'}
      </button>

      <span
        className="sr-only"
        role="status"
        aria-live="polite"
        data-testid="announce"
      >
        {revealed ? 'Data revealed' : 'Data hidden'}
      </span>
    </div>
  );
}
