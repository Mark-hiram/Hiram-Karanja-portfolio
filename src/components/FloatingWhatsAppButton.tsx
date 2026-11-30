import { useEffect, useState } from 'react';
import { RippleLayer, useRipple } from './RippleLayer';

const WHATSAPP_CHAT_URL =
  'https://wa.me/254115868897?text=Hello%20Hiram%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20ask%20about%20your%20services.';

interface FloatingWhatsAppButtonProps {
  stackAboveBackToTop: boolean;
  hiddenByModal: boolean;
}

export function FloatingWhatsAppButton({
  stackAboveBackToTop,
  hiddenByModal,
}: FloatingWhatsAppButtonProps) {
  const [hasDomPopup, setHasDomPopup] = useState(false);
  const whatsappRipple = useRipple();

  // Detect any open modal/pop-up dialog (excluding the full-page RoomOverlay)
  useEffect(() => {
    const checkForOpenPopups = () => {
      const popup = document.querySelector(
        '[role="dialog"][aria-modal="true"]:not([data-room-overlay="true"])'
      );
      setHasDomPopup(Boolean(popup));
    };

    checkForOpenPopups();

    const observer = new MutationObserver(checkForOpenPopups);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['role', 'aria-modal', 'data-room-overlay'],
    });

    return () => observer.disconnect();
  }, []);

  if (hiddenByModal || hasDomPopup) {
    return null;
  }

  return (
    <div
      style={{
        right: 'calc(env(safe-area-inset-right, 0px) + 1.25rem)',
        bottom: stackAboveBackToTop
          ? 'calc(env(safe-area-inset-bottom, 0px) + 4.75rem)'
          : 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)',
      }}
      className="fixed z-[55] transition-[bottom] duration-200 ease-out motion-reduce:transition-none"
    >
      <a
        href={WHATSAPP_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with me on WhatsApp"
        onPointerDown={whatsappRipple.onPointerDown}
        onClick={whatsappRipple.onKeyboardClick}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#15803D] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] motion-reduce:transition-none motion-reduce:hover:scale-100 dark:border-[#86EFAC]/30 dark:focus-visible:outline-[#4F83FF]"
      >
        <RippleLayer ripples={whatsappRipple.ripples} />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.19-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23m-4.53 3.7c-.21 0-.54.08-.83.39-.28.31-1.09 1.07-1.09 2.61 0 1.54 1.12 3.02 1.28 3.23.16.21 2.17 3.46 5.36 4.71 2.65 1.04 3.19.83 3.77.78.57-.05 1.85-.75 2.11-1.48.26-.73.26-1.35.18-1.48-.08-.13-.28-.21-.6-.36-.31-.16-1.85-.91-2.13-1.02-.29-.1-.49-.16-.7.16-.21.31-.81 1.02-.99 1.23-.18.21-.36.23-.68.08-.31-.16-1.32-.49-2.51-1.55-.93-.83-1.56-1.85-1.74-2.16-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.7-1.7-.96-2.32-.25-.61-.51-.52-.7-.53Z" />
        </svg>

        <span
          role="tooltip"
          className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#D4DBE4] bg-[#12161F] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none dark:border-[#263042] dark:bg-[#1B2230] dark:text-[#F1F4F9]"
        >
          Chat with me on WhatsApp
        </span>
      </a>
    </div>
  );
}
