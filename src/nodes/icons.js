// icons.js
// ---------------------------------------------------------------------------
// Clean, single-color SVG line icons (stroke = currentColor) used in node
// headers and toolbar chips. This replaces the colorful emoji so the UI reads
// as one cohesive, "designed" set like the VectorShift reference. Color is set
// by the parent via CSS (var(--accent)).
// ---------------------------------------------------------------------------

const SVG_PROPS = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const PATHS = {
  // arrow entering a box (sign-in) -> data going IN
  input: (
    <>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </>
  ),
  // arrow leaving a box (sign-out) -> data going OUT
  output: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </>
  ),
  // "T" type marker
  text: (
    <>
      <polyline points="4 7 4 4 20 4 20 7" />
      <line x1="9" y1="20" x2="15" y2="20" />
      <line x1="12" y1="4" x2="12" y2="20" />
    </>
  ),
  // document with lines
  note: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </>
  ),
  // sparkles -> AI / LLM
  llm: (
    <>
      <path d="M12 3l1.8 4.9L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-2.1L12 3z" />
      <path d="M18.5 14.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" />
    </>
  ),
  // divide symbol -> Math
  math: (
    <>
      <circle cx="12" cy="6" r="1.4" fill="currentColor" stroke="none" />
      <line x1="5" y1="12" x2="19" y2="12" />
      <circle cx="12" cy="18" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  // funnel -> Filter
  filter: <polygon points="21 4 3 4 10 12.5 10 19 14 21 14 12.5 21 4" />,
  // globe -> API / web
  api: (
    <>
      <circle cx="12" cy="12" r="9" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
    </>
  ),
  // checkmark -> success
  check: <polyline points="20 6 9 17 4 12" />,
  // warning triangle -> error / cycle
  alert: (
    <>
      <path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z" />
      <line x1="12" y1="9" x2="12" y2="13.5" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </>
  ),
  // X -> close
  close: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
  // branch -> pipeline / flow
  flow: (
    <>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </>
  ),
  // magnifier -> search
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </>
  ),
  // picture -> Image
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.6" />
      <polyline points="21 15 16 10 5 21" />
    </>
  ),
};

export const NodeIcon = ({ name, size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...SVG_PROPS} aria-hidden="true">
    {PATHS[name] || PATHS.text}
  </svg>
);
