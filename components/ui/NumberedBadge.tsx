export function NumberedBadge({ number }: { number: string }) {
  return (
    <span className="inline-grid size-10 place-items-center rounded-md bg-navy-900 text-lg font-extrabold text-white">
      {number}
    </span>
  );
}
