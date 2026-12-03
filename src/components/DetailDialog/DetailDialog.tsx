import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import { ReactNode, TouchEvent, useEffect, useId, useRef } from 'react';
import { useTranslation } from '../../i18n/context';

interface DetailDialogProps {
  onClose: () => void;
  /** Undefined at the start of the list: the button is shown disabled. */
  onPrev?: () => void;
  /** Undefined at the end of the list: the button is shown disabled. */
  onNext?: () => void;
  title: ReactNode;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  /** `light`: details on a white panel; `dark`: details on the dialog's own dark background. */
  detailsTone?: 'light' | 'dark';
  children?: ReactNode;
}

const detailsTones = {
  light: 'bg-white text-gray-900',
  // Same background as the image area above, so its padding already separates the two.
  dark: 'text-white pt-0 md:pt-0 lg:pt-0',
};

/** Opens as a modal when mounted; unmount it to close. */
export default function DetailDialog({
  onClose,
  onPrev,
  onNext,
  title,
  image,
  imageAlt,
  imageClassName = 'bg-black',
  detailsTone = 'light',
  children,
}: DetailDialogProps): JSX.Element {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  // Captured during the first render, before showModal() moves focus into the dialog.
  const openerRef = useRef(document.activeElement);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const opener = openerRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    // Without this, Chrome focuses the content wrapper whenever it is scrollable.
    closeButtonRef.current?.focus();
    document.documentElement.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [image]);

  const hasPrev = !!onPrev;
  const hasNext = !!onNext;
  useEffect(() => {
    // Changing item can disable the arrow that was just used or remove the focused link; keep focus
    // inside the dialog, which is also what receives the arrow keys.
    const active = document.activeElement;
    const isDisabled = active instanceof HTMLButtonElement && active.disabled;
    if (isDisabled || !dialogRef.current?.contains(active)) {
      closeButtonRef.current?.focus();
    }
  }, [image, hasPrev, hasNext]);

  const handleTouchStart = (event: TouchEvent): void => {
    const touch = event.changedTouches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent): void => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) {
      return;
    }
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) {
      (dx < 0 ? onNext : onPrev)?.();
    }
  };

  const navButton = (direction: 'previous' | 'next', className: string): JSX.Element => {
    const handler = direction === 'previous' ? onPrev : onNext;
    const Icon = direction === 'previous' ? ChevronLeftIcon : ChevronRightIcon;
    return (
      <button
        type="button"
        onClick={handler}
        disabled={!handler}
        aria-label={t(`dialog.${direction}`)}
        className={`shrink-0 items-center justify-center text-white hover:cursor-pointer hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-red-400 ${className}`}
      >
        <Icon fontSize="inherit" />
      </button>
    );
  };

  const outsideNavClasses =
    'hidden sm:flex h-12 w-12 text-4xl rounded-full border border-gray-500 bg-gray-800/90 disabled:hover:bg-gray-800/90';
  const headerNavClasses = 'flex sm:hidden p-1 text-2xl rounded';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // Esc is turned into a state change, so the dialog closes through the same path as the X.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // Fallback for when the browser closes the dialog without a cancel event (e.g. repeated Esc
      // without user activation). The event is dispatched asynchronously, so it may arrive after
      // the dialog was reopened (StrictMode remounts the effect above); then it must be ignored.
      onClose={(event) => !event.currentTarget.open && onClose()}
      // The dialog element spans the viewport around the visible box and the arrows, so a click
      // whose target is the dialog itself landed on the backdrop area.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={(event) => {
        const handler = { ArrowLeft: onPrev, ArrowRight: onNext }[event.key];
        if (handler) {
          event.preventDefault();
          handler();
        }
      }}
      className="m-0 h-dvh w-full max-h-none max-w-none border-0 bg-transparent p-2 sm:px-4 overflow-hidden backdrop:bg-black/75 open:flex items-center justify-center gap-4"
    >
      {navButton('previous', outsideNavClasses)}

      <div className="flex min-w-0 w-full max-w-4xl max-h-full flex-col border border-gray-500 bg-gray-800 text-white shadow-2xl">
        <div className="flex shrink-0 items-start gap-3 border-b border-gray-600 px-5 py-4 md:px-8 md:py-6 lg:px-12">
          <h2 id={titleId} className="flex-1 text-lg sm:text-xl leading-snug">
            {title}
          </h2>
          <div className="flex shrink-0 items-center gap-1">
            {navButton('previous', headerNavClasses)}
            {navButton('next', headerNavClasses)}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t('dialog.close')}
              className="p-1 rounded hover:bg-gray-600 hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-red-400"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <div
          ref={bodyRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="min-h-0 overflow-y-auto overscroll-contain"
        >
          <div className="p-5 md:p-8 lg:p-12">
            <div className={imageClassName}>
              <img
                key={image}
                src={image}
                alt={imageAlt}
                className="mx-auto w-full max-h-[55dvh] object-contain"
              />
            </div>
          </div>
          <div className={`flex flex-col gap-6 p-5 md:p-8 lg:p-12 ${detailsTones[detailsTone]}`}>
            {children}
          </div>
        </div>
      </div>

      {navButton('next', outsideNavClasses)}
    </dialog>
  );
}
