const AlertCard = ({ message, onClose, onConfirm, onCancel }) => {
  if (!message) return null;

  return (
    <div className="fixed top-25 left-1/2 transform -translate-x-1/2 z-50 bg-white shadow-lg border-l-4 border-yellow-500 p-4 rounded-lg w-80">
      <div className="text-sm text-gray-800 mb-4">{message}</div>

      <div className="flex justify-end space-x-2">
        {onConfirm && onCancel ? (
          <>
            <button
              onClick={onCancel}
              className="bg-gray-200 text-gray-800 px-3 py-1 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Confirm
            </button>
          </>
        ) : (
          <button
            onClick={onClose}
            className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
          >
            OK
          </button>
        )}
      </div>
    </div>
  );
};
export default  AlertCard;