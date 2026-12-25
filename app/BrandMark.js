export default function BrandMark({ className = "brand-symbol" }) {
  return (
    <span className={className} aria-hidden="true">
      <img src="/deploy-mark.svg" alt="" width="40" height="40" />
    </span>
  );
}
