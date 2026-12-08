/* «كريتيفيا أكاديمي» icon set (from route B, plus «check» and «chevron»). 24 px grid, 1.75 stroke, round caps and joins,
   currentColor, no fills. Drawn RTL-native: «next» points left, «back» points right; mirror them only in an LTR context.
   Injected as an inline sprite because file:// pages cannot reference an external sprite. */
(function () {
  const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">
  <symbol id="i-images" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="15.5" cy="9" r="1.75"/><path d="M3 17l5.5-4.5 4.5 3.5 3-2.5 5 4"/></symbol>
  <symbol id="i-website" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8.5h18M17.5 12.5h-9M17.5 16h-5"/></symbol>
  <symbol id="i-video" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10.5 9.2L15 12l-4.5 2.8z"/></symbol>
  <symbol id="i-agents" viewBox="0 0 24 24"><circle cx="14.5" cy="8.5" r="2.75"/><path d="M9.5 19c0-2.8 2.2-5 5-5s5 2.2 5 5"/><circle cx="7.5" cy="9.5" r="2.25"/><path d="M9.2 14.3A4.5 4.5 0 0 0 3 18.5"/></symbol>
  <symbol id="i-content" viewBox="0 0 24 24"><path d="M10 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z"/><path d="M10 3v5H5M16 12h-7M16 16h-4.5"/></symbol>
  <symbol id="i-project" viewBox="0 0 24 24"><path d="M21 7a2 2 0 0 0-2-2h-4l-2 2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/></symbol>
  <symbol id="i-notsure" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.6a2.5 2.5 0 1 0-3.5 2.3c.6.3 1 .9 1 1.6v.6"/><path d="M12 17.2h.01" stroke-width="2.4"/></symbol>
  <symbol id="i-try" viewBox="0 0 24 24"><path d="M8 5v14M6.5 5h3M6.5 19h3M20 9.5h-8M20 14.5h-5"/></symbol>
  <symbol id="i-improve" viewBox="0 0 24 24"><path d="M20 8h-9M7 8H4M20 16h-3M13 16H4"/><circle cx="9" cy="8" r="2"/><circle cx="15" cy="16" r="2"/></symbol>
  <symbol id="i-next" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-chevron" viewBox="0 0 24 24"><path d="M14.5 6l-6 6 6 6"/></symbol>
  <symbol id="i-done" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5.5 12.5l4.2 4.2L18.5 8"/></symbol>
  <symbol id="i-tool" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8V20h3.2l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect x="4" y="8" width="12" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"/></symbol>
  <symbol id="i-file" viewBox="0 0 24 24"><path d="M10 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z"/><path d="M10 3v5H5"/></symbol>
  <symbol id="i-preview" viewBox="0 0 24 24"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.75"/></symbol>
  <symbol id="i-link" viewBox="0 0 24 24"><rect x="12" y="4" width="9" height="5" rx="1"/><path d="M16.5 9v5a2 2 0 0 1-2 2H10"/><rect x="3" y="12.5" width="7" height="7.5" rx="1.5"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4.5"/><path d="M12 17.3h.01" stroke-width="2.4"/></symbol>
</svg>`;
  document.body.insertAdjacentHTML('afterbegin', sprite);
})();
