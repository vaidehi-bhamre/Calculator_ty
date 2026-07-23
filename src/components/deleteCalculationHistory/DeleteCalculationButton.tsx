interface DeleteCalculationButtonProps {
  calculationId: number;
  onDeleteSuccess: () => void | Promise<void>;
}

interface DeleteCalculationResponse {
  message: string;
}

const DeleteCalculationButton = ({
  calculationId,
  onDeleteSuccess,
}: DeleteCalculationButtonProps) => {
  const handleDeleteCalculation = async (): Promise<void> => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this calculation?"
    );

    if (!isConfirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/calculations/${calculationId}`,
        {
          method: "DELETE",
        }
      );

      const data: DeleteCalculationResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete calculation");
      }

      await onDeleteSuccess();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong while deleting calculation";

      alert(errorMessage);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleDeleteCalculation()}
      className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100 hover:text-red-700"
    >
      Delete
    </button>
  );
};

export default DeleteCalculationButton;