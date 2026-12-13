export default function VercelAction({ action }) {
  if (!action) return null;
  return (
    <a className="vercel-action" href={action.href} target="_blank" rel="noopener noreferrer">
      <span className="vercel-action-copy">
        <small>OPEN THE RELEVANT TOOL</small>
        <strong>{action.label}</strong>
        <span>{action.detail}</span>
      </span>
    </a>
  );
}
