"use client";

export default function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print-hide inline-flex min-h-11 items-center justify-center rounded-md border border-primary px-5 py-2.5 font-semibold text-primary transition-colors hover:bg-surface"
    >
      {label}
    </button>
  );
}
