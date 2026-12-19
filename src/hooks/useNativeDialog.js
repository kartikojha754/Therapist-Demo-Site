import { useEffect, useRef } from 'react';

/**
 * Manages native <dialog> showModal()/close() synchronization,
 * pointer-coordinate light-dismiss fallback when closedBy is unsupported,
 * and distinguishes programmatic closes (step transitions) from user dismissals.
 */
export function useNativeDialog(dialogRef, isOpen, onUserClose) {
  const programmaticCloseRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      programmaticCloseRef.current = false;
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      programmaticCloseRef.current = true;
      dialog.close();
    }
  }, [dialogRef, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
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
  }, [dialogRef]);

  const handleNativeClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    if (programmaticCloseRef.current) {
      programmaticCloseRef.current = false;
      return;
    }
    onUserClose?.();
  };

  return handleNativeClose;
}
