export default function ActionLabel({ label, arrow = true }: { label: string; arrow?: boolean }) {
  return (
    <>
      <span className="action-label"><span data-label={label}>{label}</span></span>
      {arrow && <span aria-hidden="true" className="action-arrow">↗</span>}
    </>
  );
}
