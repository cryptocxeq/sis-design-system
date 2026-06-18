/* ============================================================================
   SIS Design System — canonical icon registry (Lucide-style, 24x24 viewBox).
   ONE de-duplicated set, consolidated from the prototypes. Do not hand-roll
   per-feature icon sets; add here instead. 60 icons.

   Render contract: fill=none, stroke=currentColor, round caps/joins,
   stroke-width=var(--icon-stroke), size=var(--icon-size). Use SISIcon(name).
   ========================================================================= */
window.SIS_ICONS = {
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  alertCircle: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5M12 16h.01",
  alertTriangle: "M12 3l10 17H2zM12 9v5M12 18h.01",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  bell: "M18 9a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 21a2 2 0 0 1-3.4 0",
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 8h2a2 2 0 0 1 2 2v11M8 7h2M8 11h2M8 15h2",
  calendar: "M3 5h18v16H3zM3 9h18M8 3v4M16 3v4",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM12 17m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  check: "M20 6L9 17l-5-5",
  checkCircle: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12l3 3 5-6",
  chevronDown: "M6 9l6 6 6-6",
  chevronLeft: "M15 6l-6 6 6 6",
  chevronRight: "M9 6l6 6-6 6",
  chevronsRight: "M6 17l5-5-5-5M13 17l5-5-5-5",
  circle: "M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0",
  clock: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2",
  dot: "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  download: "M12 4v12M7 11l5 5 5-5M4 20h16",
  edit: "M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  eyeOff: "M9.9 4.2A10 10 0 0 1 12 4c6 0 10 7 10 7a18 18 0 0 1-3 3.5M6.6 6.6A18 18 0 0 0 2 11s4 7 10 7a10 10 0 0 0 3.1-.5M3 3l18 18M9.5 9.5a3 3 0 0 0 4.2 4.2",
  fileText: "M6 2h8l4 4v16H6zM14 2v4h4M9 13h6M9 17h6M9 9h2",
  filter: "M3 4h18l-7 8v6l-4 2v-8z",
  flag: "M4 22V4h13l-2 4 2 4H4",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  helpCircle: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  idcard: "M3 5h18v14H3zM7 9h4M7 13h7M16 9h2v4a3 3 0 0 1-3 0V9z",
  info: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 11v5M12 8h.01",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  mail: "M2 5h20v14H2zM2 6l10 7 10-7",
  menu: "M3 6h18M3 12h18M3 18h18",
  moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  panelLeft: "M3 4h18v16H3zM9 4v16",
  paperclip: "M21 11l-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8.5-8.5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  plus: "M12 5v14M5 12h14",
  printer: "M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z",
  qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14h1M14 20h3M20 17v4",
  refresh: "M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16",
  scan: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10",
  search: "M11 11m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M21 21l-4.3-4.3",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
  shieldCheck: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  square: "M5 5h14v14H5z",
  star: "M12 3l2.9 6 6.1.9-4.5 4.3 1.1 6.1L12 17.8 6.4 20.3l1.1-6.1L3 9.9 9.1 9z",
  sun: "M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 2v2M12 20v2M4 4l1.5 1.5M18.5 18.5L20 20M2 12h2M20 12h2M4 20l1.5-1.5M18.5 5.5L20 4",
  sync: "M21 12a9 9 0 0 1-9 9 9 9 0 0 1-8-5M3 12a9 9 0 0 1 9-9 9 9 0 0 1 8 5M21 3v5h-5M3 21v-5h5",
  trend: "M3 17l6-6 4 4 7-7M14 7h6v6",
  triangle: "M12 4l9 16H3z",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
  user: "M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2M12 11m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  x: "M18 6L6 18M6 6l12 12",
  zap: "M13 2L3 14h7l-1 8 10-12h-7z"
};

window.SISIcon = function (name, opts) {
  opts = opts || {};
  var d = window.SIS_ICONS[name];
  if (!d) return '';
  var size = opts.size || 'var(--icon-size)';
  var sw = opts.stroke || 'var(--icon-stroke)';
  var color = opts.color || 'currentColor';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="' + color +
    '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" width="' +
    size + '" height="' + size + '" aria-hidden="true"><path d="' + d + '"/></svg>';
};
if (typeof module !== 'undefined') module.exports = { SIS_ICONS: window.SIS_ICONS, SISIcon: window.SISIcon };
