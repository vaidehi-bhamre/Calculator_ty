interface DeleteAllCalculationsButtonProps {
  disabled?: boolean;
  onDeleteAllSuccess: () => void | Promise<void>;
}

interface DeleteAllCalculationsResponse {
  message: string;
  deletedCount?: number;
}

const DeleteAllCalculationsButton = ({
  disabled = false,
  onDeleteAllSuccess,
}: DeleteAllCalculationsButtonProps) => {
  const handleDeleteAllCalculations = async (): Promise<void> => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete all calculation history?"
    );

    if (!isConfirmed) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/calculations",
        {
          method: "DELETE",
        }
      );

      const data: DeleteAllCalculationsResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete all calculations");
      }

      await onDeleteAllSuccess();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong while deleting all calculations";

      alert(errorMessage);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => void handleDeleteAllCalculations()}
      className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none disabled:hover:translate-y-0"
    >
      Delete All
    </button>
  );
};

export default DeleteAllCalculationsButton;