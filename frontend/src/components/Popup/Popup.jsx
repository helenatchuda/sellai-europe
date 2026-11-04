import { useEffect } from 'react';

export default function Popup(props) {
  const { title, children, onClose, className = "" } = props;

  useEffect(() => {
    if (!onClose) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className={`popup ${className}`.trim()}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div className="popup__content" role="dialog" aria-modal="true" aria-label={title || 'Janela modal'}>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="popup__close"
            type="button"
          >
            ×
          </button>
        )}
        {title && <h3 className="popup__title">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
