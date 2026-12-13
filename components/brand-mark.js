export default function BrandMark({ size = 30, className = "brand-mark" }) {
  return <img className={className} src="/deploy-mark.svg" alt="" width={size} height={size} decoding="async" />;
}
