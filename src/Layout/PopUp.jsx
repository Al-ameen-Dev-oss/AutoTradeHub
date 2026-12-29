
import { useEffect } from "react";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaTimes,
  FaShieldAlt,
} from "react-icons/fa";

import "../Styles/PopUp.css";

function PopUp({
  open,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onClose,
  hideCancel = false,
  type = "danger",
}) {
  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && onClose) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  const popupTypes = {
    success: {
      icon: <FaCheckCircle />,
      label: "Success",
    },
    warning: {
      icon: <FaExclamationTriangle />,
      label: "Warning",
    },
    info: {
      icon: <FaInfoCircle />,
      label: "Information",
    },
    danger: {
      icon: <FaShieldAlt />,
      label: "Confirmation",
    },
  };

  const currentType = popupTypes[type] || popupTypes.danger;

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    } else if (onClose) {
      onClose();
    }
  };

  return (
    <div
      className="popup-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && onClose) {
          onClose();
        }
      }}
    >
      <div
        className={`popup-modal popup-${type}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        aria-describedby="popup-message"
      >
        <button
          type="button"
          className="popup-close"
          onClick={onClose}
          aria-label="Close popup"
        >
          <FaTimes />
        </button>

        <div className="popup-icon-wrapper">
          <div className="popup-icon">
            {currentType.icon}
          </div>
        </div>

        <span className="popup-label">
          {currentType.label}
        </span>

        <h2 id="popup-title" className="popup-title">
          {title}
        </h2>

        <p id="popup-message" className="popup-message">
          {message}
        </p>

        <div className={`popup-actions ${hideCancel ? "popup-single-action" : ""}`}>
          {!hideCancel && (
            <button
              type="button"
              className="popup-cancel-btn"
              onClick={onClose}
            >
              {cancelText}
            </button>
          )}

          <button
            type="button"
            className="popup-confirm-btn"
            onClick={handleConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PopUp;
