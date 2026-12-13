// Replace this placeholder with the approved ad provider's responsive unit.
export default function Ad({ w = "100%", h = 100, className = "" }) {
  return (
    <div className={`ad ${className}`.trim()} style={{ width: w, minHeight: h }} aria-label="Advertisement">
      <span>Advertisement</span>
    </div>
  );
}
