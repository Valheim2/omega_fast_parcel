"use client";

export function ErrorFallback({
  error,
  resetErrorBoundary
}: {
  error: any;
  resetErrorBoundary: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <p className="text-2xl font-bold">{`Il y a eu un problème :`}</p>
      <pre className="text-lg">{error.message}</pre>
      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={resetErrorBoundary}
      >
        {`Essayez à nouveau`}
      </button>
    </div>
  );
}
