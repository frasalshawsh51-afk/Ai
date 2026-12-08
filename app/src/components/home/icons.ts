/** Path data of the design-system icons (brand/selected/src/icons.js). Rendered by Icon.astro. */
export const ICON_PATHS = {
  images: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="15.5" cy="9" r="1.75"/><path d="M3 17l5.5-4.5 4.5 3.5 3-2.5 5 4"/>',
  website: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8.5h18M17.5 12.5h-9M17.5 16h-5"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10.5 9.2L15 12l-4.5 2.8z"/>',
  agents:
    '<circle cx="14.5" cy="8.5" r="2.75"/><path d="M9.5 19c0-2.8 2.2-5 5-5s5 2.2 5 5"/><circle cx="7.5" cy="9.5" r="2.25"/><path d="M9.2 14.3A4.5 4.5 0 0 0 3 18.5"/>',
  content: '<path d="M10 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z"/><path d="M10 3v5H5M16 12h-7M16 16h-4.5"/>',
  project: '<path d="M21 7a2 2 0 0 0-2-2h-4l-2 2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/>',
  notsure: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.6a2.5 2.5 0 1 0-3.5 2.3c.6.3 1 .9 1 1.6v.6"/><path d="M12 17.2h.01" stroke-width="2.4"/>',
  try: '<path d="M8 5v14M6.5 5h3M6.5 19h3M20 9.5h-8M20 14.5h-5"/>',
  improve: '<path d="M20 8h-9M7 8H4M20 16h-3M13 16H4"/><circle cx="9" cy="8" r="2"/><circle cx="15" cy="16" r="2"/>',
  next: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  back: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M14.5 6l-6 6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
  check: '<path d="M5.5 12.5l4.2 4.2L18.5 8"/>',
  cross: '<path d="M7 7l10 10M17 7L7 17"/>',
  partial: '<path d="M6 12h12"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8V20h3.2l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  file: '<path d="M10 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z"/><path d="M10 3v5H5"/>',
  preview: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.75"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10.5 9.2L15 12l-4.5 2.8z"/>',
} as const;

export type IconName = keyof typeof ICON_PATHS;
