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
  if (!open) return null;

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    } else if (onClose) {
      onClose();
    }
  };

  const buttonColor =
    type === "success"
      ? "bg-green-600 hover:bg-green-700"
      : type === "warning"
      ? "bg-yellow-500 hover:bg-yellow-600"
      : "bg-red-500 hover:bg-red-600";

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-[400px] rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95">

        <h2 className="text-2xl font-bold mb-3">
          {title}
        </h2>

        <p className="text-gray-500 mb-6">
          {message}
        </p>

        <div className="flex justify-end gap-3">

          {!hideCancel && (
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
            >
              {cancelText}
            </button>
          )}

          <button
            onClick={handleConfirm}
            className={`px-5 py-2 rounded-xl text-white transition ${buttonColor}`}
          >
            {confirmText}
          </button>

        </div>

      </div>
    </div>
  );
}

export default PopUp;