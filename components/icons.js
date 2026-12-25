const base = {
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

export function SearchIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="8.75" cy="8.75" r="5.75" />
      <path d="m13.1 13.1 3.9 3.9" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 6.5h13M3.5 10h13M3.5 13.5h13" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="m5.5 5.5 9 9M14.5 5.5l-9 9" />
    </svg>
  );
}

export function ExternalIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M11 4.5h4.5V9M15.5 4.5 9.5 10.5M8.5 5.5H5a.5.5 0 0 0-.5.5v9.5a.5.5 0 0 0 .5.5h9.5a.5.5 0 0 0 .5-.5V11.5" />
    </svg>
  );
}
