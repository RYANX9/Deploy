import { ExternalIcon } from "./icons";

export default function ActionLink({ action }) {
  return (
    <a className="action-link" href={action.href} target="_blank" rel="noopener noreferrer">
      <span className="action-link-copy">
        <strong>{action.label}</strong>
        <span>{action.detail}</span>
      </span>
      <ExternalIcon className="action-link-icon" />
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  );
}
