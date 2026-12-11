export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent bg-bg px-2.5 py-0.5 text-xs font-semibold text-text">
      {status}
    </span>
  );
}
