var Y="linuxdo-ultimate-embedded-styles",q=`
.cooked .ldu-inline-base64 {
  text-decoration-line: underline;
  text-decoration-color: var(--tertiary, #0088cc);
  cursor: pointer;
}
.cooked .ldu-inline-base64:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
.ldu-post-copy-status {
  position: fixed;
  z-index: 1000004;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  padding: 4px 12px;
  border: 1px solid var(--primary-low, #d9d9d9);
  border-radius: 6px;
  background: var(--secondary, white);
  color: var(--primary, #222);
  pointer-events: none;
}

[data-identifier="post-text-selection-toolbar"] .ldu-base64-trigger {
  flex: 0 0 auto;
}
[data-identifier="post-text-selection-toolbar"]:has(.ldu-base64-trigger) {
  max-width: min(500px, calc(100dvw - 20px)) !important;
}
@media (max-width: 520px) {
  [data-identifier="post-text-selection-toolbar"]:has(.ldu-base64-trigger) .quote-button .buttons {
    flex-wrap: wrap;
  }
}

.ldu-base64-dialog {
  position: fixed;
  z-index: 1000004;
  display: flex;
  width: min(440px, calc(100vw - 16px));
  max-height: min(560px, calc(100vh - 16px));
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--ldu-border, #313131);
  border-radius: 6px;
  background: var(--ldu-surface, #222);
  box-shadow: 0 14px 34px rgb(0 0 0 / 42%);
  color: var(--ldu-text, #ddd);
  font-family: var(--font-family, Inter, Arial, sans-serif);
  opacity: 1;
  transform: translateY(0) scale(1);
  transform-origin: top left;
  transition: opacity 160ms ease-out, transform 180ms var(--ldu-ease-out, cubic-bezier(.23, 1, .32, 1));
}

.ldu-base64-dialog[hidden] { display: none; }
.ldu-base64-dialog[data-state="error"] { border-color: color-mix(in srgb, var(--ldu-danger, #d04437) 70%, var(--ldu-border, #313131)); }
.ldu-base64-dialog.is-dragging { cursor: move; user-select: none; }
.ldu-base64-dialog.is-dragging textarea { pointer-events: none; }
.ldu-base64-header,
.ldu-base64-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: none;
  padding: 10px 12px;
  border-color: var(--ldu-border, #313131);
  background: var(--ldu-surface-muted, #2a2a2a);
}
.ldu-base64-header { border-bottom: 1px solid var(--ldu-border, #313131); }
.ldu-base64-footer { justify-content: flex-end; border-top: 1px solid var(--ldu-border, #313131); }
.ldu-base64-drag-handle { display: flex; min-width: 0; flex: 1; align-items: baseline; gap: 8px; cursor: move; outline: 0; }
.ldu-base64-title { color: var(--ldu-text, #ddd); font-size: 15px; font-weight: 700; }
.ldu-base64-subtitle { color: var(--primary-medium, #999); font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
.ldu-base64-close { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--primary-medium, #999); cursor: pointer; }
.ldu-base64-close:hover { background: var(--primary-low, #333); color: var(--ldu-text, #ddd); }
.ldu-base64-body { display: grid; min-height: 0; gap: 12px; overflow-x: hidden; overflow-y: auto; padding: 14px 12px; }
.ldu-base64-field { display: grid; gap: 6px; color: var(--primary-medium, #aaa); font-size: 12px; font-weight: 600; }
.ldu-base64-field textarea { width: 100%; min-height: 92px; max-height: 220px; box-sizing: border-box; resize: vertical; border: 1px solid var(--ldu-border, #313131); border-radius: 4px; background: color-mix(in srgb, var(--ldu-text, #ddd) 5%, var(--ldu-surface, #222)); color: var(--ldu-text, #ddd); font: inherit; font-size: 13px; font-weight: 400; line-height: 1.5; padding: 9px 10px; }
.ldu-base64-field textarea:focus { border-color: var(--ldu-accent, #0088cc); outline: 2px solid color-mix(in srgb, var(--ldu-accent, #0088cc) 35%, transparent); outline-offset: 1px; }
.ldu-base64-output { background: color-mix(in srgb, var(--ldu-surface-muted, #2a2a2a) 78%, var(--ldu-surface, #222)); }
.ldu-base64-options { display: flex; flex-wrap: wrap; gap: 8px; }
.ldu-base64-mode { display: inline-flex; padding: 2px; border: 1px solid var(--ldu-border, #313131); border-radius: 4px; background: var(--ldu-surface-muted, #2a2a2a); }
.ldu-base64-mode-button { min-width: 58px; padding: 5px 10px; border: 0; border-radius: 2px; background: transparent; color: var(--primary-medium, #aaa); cursor: pointer; font: inherit; font-size: 12px; font-weight: 600; }
.ldu-base64-mode-button.is-active { background: var(--ldu-accent, #0088cc); color: #fff; }
.ldu-base64-status { min-height: 18px; color: var(--primary-medium, #aaa); font-size: 12px; line-height: 1.5; }
.ldu-base64-dialog[data-state="error"] .ldu-base64-status { color: var(--ldu-danger, #f85149); }
.ldu-base64-footer button { display: inline-flex; align-items: center; gap: 5px; min-height: 30px; padding: 5px 9px; border: 1px solid var(--ldu-border, #313131); border-radius: 4px; background: transparent; color: var(--ldu-text, #ddd); cursor: pointer; font: inherit; font-size: 12px; }
.ldu-base64-footer .ldu-base64-copy { border-color: var(--ldu-accent, #0088cc); background: var(--ldu-accent, #0088cc); color: #fff; }
.ldu-base64-dialog :is(button):active { transform: scale(.97); }
.ldu-base64-dialog :is(button, textarea):focus-visible { outline: 2px solid var(--ldu-accent, #0088cc); outline-offset: 2px; }
@media (max-width: 480px) {
  .ldu-base64-dialog { width: calc(100vw - 16px); }
  .ldu-base64-footer { flex-wrap: wrap; }
}
@media (prefers-reduced-motion: reduce) {
  .ldu-base64-dialog { transition-duration: 0ms; }
}
`,lt=`
:root {
  --ldu-sidebar-width: 216px;
  --ldu-topic-track: 0.65fr;
  --ldu-list-track: 0.35fr;
  /* Set by LayoutController from the rendered Discourse header. */
  --ldu-header-height: var(--header-height, 0px);
  --ldu-border: var(--primary-low, #d9d9d9);
  --ldu-surface: var(--secondary, #fff);
  --ldu-surface-muted: var(--primary-very-low, #f5f5f5);
  --ldu-text: var(--primary, #222);
  --ldu-accent: var(--tertiary, #0088cc);
  --ldu-danger: var(--danger, #d04437);
  --ldu-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ldu-vertical-tabs-collapsed: calc(var(--font-0, 1rem) * 2.75);
}

html[data-ldu-hide-notices="true"] #global-notice-alert-global-notice,
html[data-ldu-hide-posters="true"] #main-outlet .topic-list .posters,
html[data-ldu-hide-category-badges="true"] #main-outlet .topic-list .badge-category__wrapper,
html[data-ldu-hide-tags="true"] #main-outlet .topic-list a.discourse-tag {
  display: none !important;
}

html[data-ldu-low-end="true"] *,
html[data-ldu-low-end="true"] *::before,
html[data-ldu-low-end="true"] *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}

body.ldu-layout-active {
  overflow-x: hidden !important;
  overflow-y: hidden !important;
}

html.ldu-layout-two-root {
  scrollbar-width: none;
}

html.ldu-layout-two-root::-webkit-scrollbar {
  width: 0;
  height: 0;
}

body.ldu-layout-active #main-container {
  width: 100% !important;
  max-width: none !important;
  padding-inline: 0 !important;
}

body.ldu-layout-active .d-header .wrap,
body.ldu-layout-active .d-header .contents {
  width: 100% !important;
  max-width: none !important;
}

body.ldu-layout-active .d-header .wrap {
  padding-inline: 8px !important;
}

body.ldu-layout-active #main-outlet-wrapper {
  display: block !important;
  width: 100% !important;
  max-width: none !important;
  min-height: calc(100vh - var(--ldu-header-height)) !important;
  padding: 0 !important;
}

#ldu-layout-shell {
  position: fixed;
  z-index: 3;
  inset: var(--ldu-header-height) 0 0;
  display: grid;
  width: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  pointer-events: none;
}

#ldu-layout-shell[hidden] { display: none !important; }

body.ldu-layout-active.ldu-layout-three #ldu-layout-shell {
  grid-template-columns: var(--ldu-sidebar-width) minmax(0, var(--ldu-topic-track)) minmax(0, var(--ldu-list-track)) !important;
  grid-template-areas: "sidebar topic list" !important;
}

body.ldu-layout-active.ldu-layout-three:not(.has-sidebar-page) #ldu-layout-shell {
  grid-template-columns: minmax(0, var(--ldu-topic-track)) minmax(0, var(--ldu-list-track)) !important;
  grid-template-areas: "topic list" !important;
}

body.ldu-layout-active.ldu-layout-three.ldu-secondary-open #ldu-layout-shell {
  grid-template-columns: var(--ldu-sidebar-width) minmax(0, var(--ldu-topic-split-track)) minmax(0, var(--ldu-topic-split-track)) minmax(0, var(--ldu-list-track)) !important;
  grid-template-areas: "sidebar topic secondary-topic list" !important;
}

body.ldu-layout-active.ldu-layout-three.ldu-secondary-open:not(.has-sidebar-page) #ldu-layout-shell {
  grid-template-columns: minmax(0, var(--ldu-topic-split-track)) minmax(0, var(--ldu-topic-split-track)) minmax(0, var(--ldu-list-track)) !important;
  grid-template-areas: "topic secondary-topic list" !important;
}

body.ldu-layout-active.ldu-layout-two #ldu-layout-shell {
  grid-template-columns: minmax(52px, var(--ldu-sidebar-width)) minmax(0, var(--ldu-list-track)) minmax(0, var(--ldu-topic-track)) !important;
  grid-template-areas: "sidebar list topic" !important;
}

body.ldu-layout-active.ldu-layout-two:not(.has-sidebar-page) #ldu-layout-shell {
  grid-template-columns: minmax(0, var(--ldu-list-track)) minmax(0, var(--ldu-topic-track)) !important;
  grid-template-areas: "list topic" !important;
}

body.ldu-layout-active.ldu-layout-two.ldu-secondary-open #ldu-layout-shell {
  grid-template-columns: minmax(52px, var(--ldu-sidebar-width)) minmax(0, var(--ldu-list-track)) minmax(0, var(--ldu-topic-split-track)) minmax(0, var(--ldu-topic-split-track)) !important;
  grid-template-areas: "sidebar list topic secondary-topic" !important;
}

body.ldu-layout-active.ldu-layout-two.ldu-secondary-open:not(.has-sidebar-page) #ldu-layout-shell {
  grid-template-columns: minmax(0, var(--ldu-list-track)) minmax(0, var(--ldu-topic-split-track)) minmax(0, var(--ldu-topic-split-track)) !important;
  grid-template-areas: "list topic secondary-topic" !important;
}

body.ldu-layout-active #main-outlet-wrapper > .sidebar-wrapper {
  position: fixed !important;
  z-index: 6;
  top: var(--ldu-header-height) !important;
  bottom: 0;
  left: 0;
  width: var(--ldu-sidebar-width) !important;
  min-width: 0 !important;
  height: calc(100vh - var(--ldu-header-height)) !important;
  max-height: none !important;
  overflow: auto !important;
  background: var(--ldu-surface);
  border-right: 1px solid var(--ldu-border);
}

body.ldu-layout-active:not(.has-sidebar-page) #main-outlet-wrapper > .sidebar-wrapper {
  display: none !important;
}

body.ldu-layout-active #main-outlet {
  display: none !important;
}

.ldu-list-content {
  position: relative;
  grid-area: list;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  pointer-events: auto;
  background: var(--ldu-surface);
  border-inline: 1px solid var(--ldu-border);
}

.ldu-list-content.is-native-handoff {
  overflow: auto;
  overscroll-behavior: contain;
}

.ldu-list-content.is-native-handoff > #main-outlet {
  display: block !important;
  width: 100% !important;
  max-width: none !important;
  min-height: 100% !important;
  margin: 0 !important;
  padding-inline: 8px !important;
  box-sizing: border-box;
}

.ldu-list-content.is-native-handoff > .ldu-list-frame {
  visibility: hidden;
  pointer-events: none;
}

.ldu-list-frame {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  max-height: none !important;
  border: 0;
  background: var(--ldu-surface);
}

@container (max-width: 480px) {
  #main-outlet .topic-list .views { display: none !important; }
  #main-outlet .topic-list .topic-list-data { padding-inline: 6px !important; }
}

@container (max-width: 410px) {
  #main-outlet .topic-list .activity { display: none !important; }
  #main-outlet .topic-list .main-link { width: 100% !important; }
}

#ldu-topic-panel,
#ldu-secondary-topic-panel {
  grid-area: topic;
  position: sticky;
  top: var(--ldu-header-height);
  display: flex;
  height: calc(100vh - var(--ldu-header-height));
  min-width: 0;
  min-height: 0;
  align-self: start;
  flex-direction: column;
  overflow: hidden;
  background: var(--ldu-surface);
  color: var(--ldu-text);
  border-inline: 1px solid var(--ldu-border);
  container-type: inline-size;
}

#ldu-layout-shell #ldu-topic-panel,
#ldu-layout-shell #ldu-secondary-topic-panel {
  position: relative;
  top: auto;
  width: auto;
  height: 100%;
  pointer-events: auto;
}

#ldu-topic-panel[hidden],
#ldu-secondary-topic-panel[hidden] { display: none !important; }

#ldu-secondary-topic-panel {
  grid-area: secondary-topic;
  border-left: 0;
}

body.ldu-layout-three:not(.has-sidebar-page) #ldu-topic-panel { border-left: 0; }
body.ldu-layout-two:not(.ldu-secondary-open) #ldu-topic-panel,
body.ldu-layout-two.ldu-secondary-open #ldu-secondary-topic-panel { border-right: 0; }

.ldu-topic-toolbar {
  display: flex;
  min-height: 38px;
  align-items: center;
  border-bottom: 1px solid var(--ldu-border);
  background: var(--ldu-surface-muted);
}

/* Vertical rails have four explicit states: left/right and auto/static. */
body.ldu-tabs-vertical #ldu-topic-panel,
body.ldu-tabs-vertical #ldu-secondary-topic-panel {
  display: grid;
  grid-template-rows: minmax(0, 1fr);
}

body.ldu-tabs-vertical .ldu-topic-content {
  grid-row: 1;
}

body.ldu-tabs-vertical .ldu-topic-toolbar {
  --ldu-tabs-collapsed-clip: inset(0 calc(100% - var(--ldu-vertical-tabs-collapsed)) 0 0);
  z-index: 4;
  grid-row: 1;
  display: flex;
  width: min(17rem, max(10rem, calc(100cqi - .75rem)));
  min-height: 0;
  height: 100%;
  flex-direction: column;
  align-items: stretch;
  overflow: hidden;
  border-right: 1px solid var(--ldu-border);
  box-shadow: 4px 0 14px rgb(0 0 0 / 12%);
  clip-path: var(--ldu-tabs-collapsed-clip);
  transition: clip-path 180ms var(--ldu-ease-out), opacity 180ms ease-out;
  transition-delay: 180ms;
}

/* A left-side detail layout keeps every rail on the left. */
body.ldu-tabs-vertical:not(.ldu-layout-two) #ldu-topic-panel,
body.ldu-tabs-vertical:not(.ldu-layout-two) #ldu-secondary-topic-panel {
  grid-template-columns: var(--ldu-vertical-tabs-collapsed) minmax(0, 1fr);
}

body.ldu-tabs-vertical:not(.ldu-layout-two) .ldu-topic-toolbar {
  position: relative;
  grid-column: 1;
}

body.ldu-tabs-vertical:not(.ldu-layout-two) .ldu-topic-content {
  grid-column: 2;
}

/* A right-side detail layout keeps every rail on the right. */
body.ldu-tabs-vertical.ldu-layout-two #ldu-topic-panel,
body.ldu-tabs-vertical.ldu-layout-two #ldu-secondary-topic-panel {
  grid-template-columns: minmax(0, 1fr);
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-topic-toolbar {
  --ldu-tabs-collapsed-clip: inset(0 0 0 calc(100% - var(--ldu-vertical-tabs-collapsed)));
  position: absolute;
  inset-block: 0;
  right: 0;
  border-right: 0;
  border-left: 1px solid var(--ldu-border);
  box-shadow: -4px 0 14px rgb(0 0 0 / 12%);
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-topic-content {
  grid-column: 1;
}

body.ldu-tabs-vertical .ldu-topic-toolbar:hover,
body.ldu-tabs-vertical .ldu-topic-toolbar:has(:focus-visible),
body.ldu-tabs-vertical .ldu-topic-toolbar.is-interaction-locked,
body.ldu-tabs-vertical .ldu-topic-toolbar:has(.ldu-tab-strip.is-reordering) {
  clip-path: inset(0);
  transition-delay: 80ms;
}

/* Fixed left rail. */
body.ldu-tabs-vertical.ldu-vertical-tabs-static:not(.ldu-layout-two) #ldu-topic-panel,
body.ldu-tabs-vertical.ldu-vertical-tabs-static:not(.ldu-layout-two) #ldu-secondary-topic-panel {
  grid-template-columns: min(17rem, max(10rem, 46%)) minmax(0, 1fr);
}

/* Fixed right rail. */
body.ldu-tabs-vertical.ldu-layout-two.ldu-vertical-tabs-static #ldu-topic-panel,
body.ldu-tabs-vertical.ldu-layout-two.ldu-vertical-tabs-static #ldu-secondary-topic-panel {
  grid-template-columns: minmax(0, 1fr) min(17rem, max(10rem, 46%));
}

body.ldu-tabs-vertical.ldu-vertical-tabs-static .ldu-topic-toolbar {
  position: relative;
  width: 100%;
  clip-path: inset(0);
  transition: none;
}

body.ldu-tabs-vertical.ldu-layout-two.ldu-vertical-tabs-static .ldu-topic-toolbar {
  right: auto;
  grid-column: 2;
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-topic-actions {
  justify-content: flex-end;
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-vertical-tabs-heading {
  justify-content: flex-end;
  padding-right: 7px;
  padding-left: 0;
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-vertical-tabs-heading > .ldu-symbol {
  order: 2;
  transform: scaleX(-1);
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-vertical-tabs-heading-label {
  text-align: right;
}

body.ldu-tabs-vertical .ldu-tab-title,
body.ldu-tabs-vertical .ldu-tab-group-label {
  text-align: start;
}

body.ldu-tabs-vertical .ldu-topic-toolbar .ldu-tab-strip {
  flex-direction: column;
  min-height: 0;
  align-items: stretch;
  gap: .35em;
  padding: .55em .35em;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: thin;
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-topic-toolbar .ldu-tab-strip {
  scrollbar-width: none;
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-topic-toolbar .ldu-tab-strip::-webkit-scrollbar {
  display: none;
}

body.ldu-tabs-vertical .ldu-topic-toolbar .ldu-topic-actions {
  order: -1;
  justify-content: flex-start;
  min-height: 2.75em;
  border-bottom: 1px solid var(--ldu-border);
}

.ldu-vertical-tabs-heading { display: none; }

body.ldu-tabs-vertical .ldu-vertical-tabs-heading {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: center;
  gap: 8px;
  padding-left: 7px;
  color: var(--primary-medium, #777);
  font-size: var(--font-down-1, .875rem);
  font-weight: 600;
  white-space: nowrap;
}

body.ldu-tabs-vertical .ldu-tab-item {
  position: relative;
  width: auto;
  min-width: 0;
  max-width: none;
  min-height: 2.75em;
  flex: 0 0 2.75em;
  border: 0;
  border-radius: .35em;
  font-size: var(--font-0, 1rem);
}

body.ldu-tabs-vertical .ldu-tab-button {
  display: flex;
  min-height: 2.75em;
  align-items: center;
  gap: .625em;
  padding: .625em .5em .625em .75em;
  font-size: var(--font-0, 1rem);
}

.ldu-tab-glyph {
  display: none;
  width: 20px;
  height: 20px;
  flex: 0 0 20px;
  place-items: center;
  color: var(--ldu-tab-category-color, var(--primary-medium, #777));
}

body.ldu-tabs-vertical .ldu-tab-glyph { display: inline-grid; }

body.ldu-tabs-vertical .ldu-tab-close {
  width: 1.75em;
  height: 1.75em;
  margin-right: .25em;
}

body.ldu-tabs-vertical .ldu-tab-close .ldu-symbol {
  width: 1em;
  height: 1em;
}

.ldu-tab-title {
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (hover: none) {
  body.ldu-tabs-vertical:not(.ldu-layout-two) #ldu-topic-panel,
  body.ldu-tabs-vertical:not(.ldu-layout-two) #ldu-secondary-topic-panel {
    grid-template-columns: min(17rem, max(10rem, 46%)) minmax(0, 1fr);
  }

  body.ldu-tabs-vertical.ldu-layout-two #ldu-topic-panel,
  body.ldu-tabs-vertical.ldu-layout-two #ldu-secondary-topic-panel {
    grid-template-columns: minmax(0, 1fr) min(17rem, max(10rem, 46%));
  }

  body.ldu-tabs-vertical .ldu-topic-toolbar {
    position: relative;
    width: 100%;
    clip-path: inset(0);
    transition: none;
  }

  body.ldu-tabs-vertical.ldu-layout-two .ldu-topic-toolbar {
    right: auto;
    grid-column: 2;
  }
}

body.ldu-tabs-vertical:not(.ldu-vertical-tabs-static) .ldu-topic-toolbar:not(:hover):not(:has(:focus-visible)):not(.is-interaction-locked):not(:has(.ldu-tab-strip.is-reordering)) .ldu-tab-title,
body.ldu-tabs-vertical:not(.ldu-vertical-tabs-static) .ldu-topic-toolbar:not(:hover):not(:has(:focus-visible)):not(.is-interaction-locked):not(:has(.ldu-tab-strip.is-reordering)) .ldu-tab-close,
body.ldu-tabs-vertical:not(.ldu-vertical-tabs-static) .ldu-topic-toolbar:not(:hover):not(:has(:focus-visible)):not(.is-interaction-locked):not(:has(.ldu-tab-strip.is-reordering)) .ldu-tab-group-label,
body.ldu-tabs-vertical:not(.ldu-vertical-tabs-static) .ldu-topic-toolbar:not(:hover):not(:has(:focus-visible)):not(.is-interaction-locked):not(:has(.ldu-tab-strip.is-reordering)) .ldu-vertical-tabs-heading-label {
  visibility: hidden;
}

body.ldu-tabs-vertical .ldu-tab-item.is-active {
  box-shadow: inset 3px 0 0 var(--ldu-accent);
}

body.ldu-tabs-vertical .ldu-tab-strip.is-category-colors-enabled .ldu-tab-item.is-active {
  background: color-mix(in srgb, var(--ldu-tab-category-color) 22%, var(--ldu-surface));
  box-shadow: inset 3px 0 0 color-mix(in srgb, var(--ldu-tab-category-color) 88%, var(--ldu-text));
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-tab-item.is-active {
  box-shadow: inset -3px 0 0 var(--ldu-accent);
}

body.ldu-tabs-vertical.ldu-layout-two .ldu-tab-strip.is-category-colors-enabled .ldu-tab-item.is-active {
  box-shadow: inset -3px 0 0 color-mix(in srgb, var(--ldu-tab-category-color) 88%, var(--ldu-text));
}

.ldu-tab-group-header {
  display: flex;
  min-height: 26px;
  align-items: center;
  gap: 7px;
  padding: 6px 8px 2px;
  color: var(--primary-medium, #777);
  font-size: var(--font-down-1, .875rem);
  font-weight: 600;
  letter-spacing: 0;
  white-space: nowrap;
}

.ldu-tab-group-marker {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--ldu-tab-category-color, var(--primary-medium, #777));
}

.ldu-tab-group-label {
  overflow: hidden;
  text-overflow: ellipsis;
}

body.ldu-tabs-vertical:not(.ldu-vertical-tabs-static) .ldu-tab-group-header {
  padding-left: 18px;
}

body.ldu-tabs-vertical .ldu-tab-item.is-drop-before::before,
body.ldu-tabs-vertical .ldu-tab-item.is-drop-after::after {
  top: auto;
  bottom: auto;
  left: 5px;
  right: 5px;
  width: auto;
  height: 2px;
}

body.ldu-tabs-vertical .ldu-tab-item.is-drop-before::before { top: -2px; }
body.ldu-tabs-vertical .ldu-tab-item.is-drop-after::after { bottom: -2px; }

@media (prefers-reduced-motion: reduce) {
  body.ldu-tabs-vertical .ldu-topic-toolbar { transition-duration: .01ms; }
}

.ldu-tab-strip {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: stretch;
  gap: 3px;
  overflow-x: auto;
  scrollbar-width: thin;
}

.ldu-tab-item {
  --ldu-tab-category-color: transparent;
  display: flex;
  width: auto;
  min-width: 72px;
  max-width: 220px;
  flex: 1 1 0;
  align-items: center;
  box-sizing: border-box;
  border-inline: 1px solid color-mix(in srgb, var(--ldu-border) 72%, transparent);
  background: transparent;
}

.ldu-tab-strip.is-category-colors-enabled .ldu-tab-item {
  background: color-mix(in srgb, var(--ldu-tab-category-color) 14%, transparent);
}

.ldu-tab-item.is-active {
  background: var(--ldu-surface);
  box-shadow: inset 0 -3px 0 var(--ldu-accent);
}

.ldu-tab-strip.is-category-colors-enabled .ldu-tab-item.is-active {
  background: color-mix(in srgb, var(--ldu-tab-category-color) 22%, var(--ldu-surface));
  box-shadow: inset 0 -3px 0 color-mix(in srgb, var(--ldu-tab-category-color) 88%, var(--ldu-text));
}

.ldu-tab-context-menu {
  position: fixed;
  z-index: 1000002;
  width: max-content;
  min-width: 270px;
  max-width: min(340px, calc(100vw - 16px));
  padding: 6px 0;
  overflow: hidden;
  color: var(--primary, #202124);
  border: 1px solid color-mix(in srgb, var(--primary, #202124) 14%, transparent);
  border-radius: 6px;
  background: var(--secondary, #fff);
  box-shadow: 0 8px 24px rgb(0 0 0 / 24%), 0 2px 6px rgb(0 0 0 / 18%);
  font-family: var(--font-family, Arial, sans-serif);
  font-size: var(--font-down-1, 0.875rem);
}

.ldu-context-item {
  display: grid;
  width: 100%;
  min-height: 32px;
  grid-template-columns: 18px minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 10px;
  padding: 5px 18px;
  color: inherit;
  border: 0;
  background: transparent;
  font: inherit;
  letter-spacing: 0;
  text-align: left;
  white-space: nowrap;
  cursor: default;
}

.ldu-context-item:hover,
.ldu-context-item:focus-visible { background: var(--primary-low, #e8eaed); outline: none; }
.ldu-context-item:disabled { opacity: 0.42; }
.ldu-context-icon { display: inline-flex; width: 18px; flex: none; align-items: center; justify-content: center; color: var(--primary-medium, #5f6368); pointer-events: none; }
.ldu-context-label { min-width: 0; justify-self: start; text-align: left; }
.ldu-context-item:disabled .ldu-context-icon { opacity: .75; }
.ldu-symbol { display: block; flex: none; pointer-events: none; }
.ldu-symbol-fill { fill: currentColor; }

.ldu-tab-item[draggable="true"] { cursor: grab; }
.ldu-tab-strip.is-reordering .ldu-tab-item {
  will-change: transform;
  transition: transform 150ms cubic-bezier(.2, .8, .2, 1), opacity 100ms ease-out;
}
.ldu-tab-item.is-dragging { cursor: grabbing; opacity: .52; }
.ldu-tab-item.is-drop-before::before,
.ldu-tab-item.is-drop-after::after {
  position: absolute;
  z-index: 2;
  top: 3px;
  bottom: 3px;
  width: 2px;
  border-radius: 1px;
  background: var(--ldu-accent);
  content: "";
  pointer-events: none;
}
.ldu-tab-item.is-drop-before::before { left: -3px; }
.ldu-tab-item.is-drop-after::after { right: -3px; }

@media (prefers-reduced-motion: reduce) {
  .ldu-tab-strip.is-reordering .ldu-tab-item { transition-duration: .01ms; }
}
.ldu-context-shortcut { justify-self: end; color: var(--primary-medium, #5f6368); }
.ldu-context-separator { height: 1px; margin: 5px 0; background: var(--primary-low, #dadce0); }

.ldu-tab-button {
  min-width: 0;
  flex: 1;
  padding: 7px 6px 7px 10px;
  overflow: hidden;
  border: 0;
  background: transparent;
  color: var(--ldu-text);
  cursor: pointer;
  font: inherit;
  font-size: var(--font-down-1, .875rem);
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ldu-tab-close {
  display: grid;
  width: 24px;
  height: 24px;
  margin-right: 2px;
  place-items: center;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--primary-medium, #777);
  cursor: pointer;
}

@media (hover: hover) and (pointer: fine) {
  .ldu-tab-item:hover { background: var(--primary-low, #ddd); }
  .ldu-tab-item.is-active:hover { background: var(--ldu-surface); }
  .ldu-tab-strip.is-category-colors-enabled .ldu-tab-item:hover { background: color-mix(in srgb, var(--ldu-tab-category-color) 18%, var(--primary-low, #ddd)); }
  .ldu-tab-strip.is-category-colors-enabled .ldu-tab-item.is-active:hover { background: color-mix(in srgb, var(--ldu-tab-category-color) 24%, var(--ldu-surface)); }
  .ldu-tab-close:hover { background: var(--ldu-danger); color: #fff; }
}

.ldu-topic-actions {
  display: flex;
  flex: none;
  align-items: center;
  gap: 2px;
  padding-inline: 4px;
}

.ldu-icon-button {
  display: inline-grid;
  width: 30px;
  height: 30px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ldu-text);
  cursor: pointer;
  transition: background-color 120ms ease, transform 120ms var(--ldu-ease-out);
}

.ldu-icon-button:active { transform: scale(0.97); }
.ldu-icon-button:focus-visible { outline: 2px solid var(--ldu-accent); outline-offset: 1px; }

@media (hover: hover) and (pointer: fine) {
  .ldu-icon-button:hover { background: var(--primary-low, #ddd); }
}

.ldu-topic-content {
  position: relative;
  min-height: 0;
  flex: 1;
  overflow: hidden;
  background: var(--ldu-surface);
}

.ldu-topic-empty {
  display: grid;
  height: 100%;
  place-items: center;
  color: var(--primary-medium, #777);
  font-size: 13px;
}

.ldu-topic-frame {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  max-height: none !important;
  border: 0;
  background: var(--ldu-surface);
}

.ldu-topic-frame[aria-hidden="true"] { display: none; }

.ldu-resize-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 5;
  width: 7px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: col-resize;
  touch-action: none;
}

.ldu-resize-handle::after {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 3px;
  width: 1px;
  background: transparent;
  content: "";
  transition: background-color 120ms ease;
}

.ldu-resize-handle:focus-visible::after,
.ldu-resize-handle:hover::after { background: var(--ldu-accent); }
.ldu-resize-before { left: -4px; }
.ldu-resize-after { right: -4px; }
body.ldu-layout-two .ldu-resize-after { display: none; }
body.ldu-layout-three:not(.has-sidebar-page) .ldu-resize-before { display: none; }


.ldu-settings-panel {
  position: fixed;
  top: var(--ldu-header-height);
  right: 0;
  bottom: 0;
  z-index: 1000001;
  display: block;
  width: min(440px, 100vw);
  max-height: none;
  box-sizing: border-box;
  overflow: hidden;
  color: var(--ldu-text);
  font-family: var(--font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
  transform-origin: center right;
  transition: opacity 180ms ease-out, transform 220ms var(--ldu-ease-out);
}

.ldu-settings-panel[hidden] { display: none; }

@starting-style {
  .ldu-settings-panel:not([hidden]) {
    opacity: 0;
    transform: translateX(100%);
  }
}

.ldu-settings-host {
  position: relative;
  z-index: 1000001;
  display: inline-flex;
  align-items: center;
  list-style: none;
}

.ldu-settings-host .ldu-icon-button {
  width: 32px;
  height: 32px;
  color: var(--header_primary, var(--ldu-text));
  font-size: var(--font-0, 1rem);
}

.ldu-settings-panel .dc-modal {
  display: flex;
  width: 100%;
  height: 100%;
  min-height: 0;
  flex-direction: column;
  overflow: hidden;
  border-right: 0;
  border-radius: 6px 0 0 6px;
  border: 1px solid var(--ldu-border);
  border-radius: 6px;
  background: var(--ldu-surface);
  box-shadow: 0 16px 36px rgb(0 0 0 / 55%);
}

.ldu-settings-panel .dc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: none;
  padding: 14px 20px;
  border-bottom: 1px solid var(--ldu-border);
  background: var(--ldu-surface-muted);
}

.ldu-settings-panel .dc-header h2 {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin: 0;
  padding: 0;
  color: var(--ldu-text);
  font-size: var(--font-up-1, 1.05rem);
  font-weight: 700;
  line-height: 1.3;
}

.ldu-settings-panel .ldu-brand-ultimate {
  color: #ffd43b;
  text-shadow: 0 1px 0 rgb(0 0 0 / 35%);
}

.ldu-settings-panel .ldu-settings-version {
  margin-left: 6px;
  color: var(--primary-medium, #8b949e);
  font-size: var(--font-down-2, .75rem);
  font-weight: 500;
  letter-spacing: 0;
}

.ldu-settings-panel .dc-close-btn {
  padding: 2px 6px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--primary-medium, #777);
  cursor: pointer;
  font-size: 1.2rem;
  line-height: 1;
}

.ldu-settings-panel .dc-close-btn:hover { background: var(--primary-low, #2a2d32); color: var(--ldu-text); }

.ldu-settings-panel .dc-body { min-height: 0; flex: 1 1 auto; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; padding: 18px 20px; scrollbar-gutter: stable; }

.ldu-settings-panel .dc-group { margin-bottom: 24px; padding: 0; border-top: 0; }
.ldu-settings-panel .dc-group:last-child { margin-bottom: 0; }

.ldu-settings-panel .dc-group-title {
  padding-bottom: 8px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--ldu-border);
  color: var(--ldu-text);
  font-size: var(--font-up-1, 1.125rem);
  font-weight: 700;
  letter-spacing: 0;
}

.ldu-settings-panel .dc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--ldu-border) 34%, transparent);
}

.ldu-settings-panel .dc-row:last-child { border-bottom: 0; }
.ldu-settings-panel .dc-dependent-row[hidden] { display: none; }
.ldu-settings-panel .ldu-settings-parent-group {
  border-bottom: 1px solid color-mix(in srgb, var(--ldu-border) 34%, transparent);
}
.ldu-settings-panel .ldu-settings-parent-group > .dc-row,
.ldu-settings-panel .ldu-settings-parent-group .ldu-settings-tree,
.ldu-settings-panel .ldu-settings-parent-group .ldu-settings-tree-row { border-bottom: 0; }
.ldu-settings-panel .ldu-settings-tree {
  position: relative;
  margin-left: 10px;
  padding-left: 22px;
}
.ldu-settings-panel .ldu-settings-tree::before {
  position: absolute;
  top: -12px;
  left: 0;
  height: 12px;
  border-left: 1px solid color-mix(in srgb, var(--primary-medium, #777) 38%, transparent);
  content: "";
}
.ldu-settings-panel .ldu-settings-tree-row { position: relative; }
.ldu-settings-panel .ldu-settings-tree-row::before {
  position: absolute;
  top: -1px;
  bottom: -1px;
  left: -22px;
  border-left: 1px solid color-mix(in srgb, var(--primary-medium, #777) 38%, transparent);
  content: "";
}
.ldu-settings-panel .ldu-settings-tree-row::after {
  position: absolute;
  top: 50%;
  left: -22px;
  width: 12px;
  border-top: 1px solid color-mix(in srgb, var(--primary-medium, #777) 38%, transparent);
  content: "";
}
.ldu-settings-panel .ldu-settings-tree-row:last-child::before {
  width: 12px;
  bottom: 50%;
  border-bottom: 1px solid color-mix(in srgb, var(--primary-medium, #777) 38%, transparent);
  border-bottom-left-radius: 4px;
}
.ldu-settings-panel .ldu-settings-tree-row:last-child::after { display: none; }
.ldu-settings-panel .dc-label-box { display: flex; min-width: 0; flex: 1; flex-direction: column; gap: 3px; }
.ldu-settings-panel .dc-item-title { color: var(--ldu-text); font-size: var(--font-down-1, .875rem); font-weight: 600; line-height: 1.3; }
.ldu-settings-panel .dc-item-desc { color: var(--primary-medium, #8b949e); font-size: var(--font-down-2, .75rem); line-height: 1.35; }
.ldu-settings-panel .dc-item-desc.alert { color: var(--danger, #f85149); }
.ldu-settings-panel .ldu-settings-risk[hidden] { display: none; }
.ldu-settings-panel .ldu-settings-compact-row { min-height: 42px; }
.ldu-settings-panel .ldu-settings-check-grid { display: flex; flex: none; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px 14px; }
.ldu-settings-panel .ldu-settings-check { display: inline-flex; align-items: center; gap: 5px; color: var(--primary-medium, #8b949e); cursor: pointer; font-size: var(--font-down-2, .75rem); line-height: 1.2; white-space: nowrap; }
.ldu-settings-panel .ldu-settings-check input { width: 14px; height: 14px; margin: 0; accent-color: var(--ldu-accent); cursor: pointer; }

.ldu-settings-panel .dc-switch { position: relative; display: inline-block; width: 38px; height: 20px; flex: none; }
.ldu-settings-panel .dc-switch input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.ldu-settings-panel .dc-slider { position: absolute; inset: 0; border: 1px solid color-mix(in srgb, var(--primary-medium, #777) 70%, transparent); border-radius: 20px; background: color-mix(in srgb, var(--primary-medium, #777) 42%, transparent); cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease; }
.ldu-settings-panel .dc-slider::before { position: absolute; width: 14px; height: 14px; bottom: 2px; left: 2px; border-radius: 50%; background: #d1d5db; content: ""; transition: transform 150ms var(--ldu-ease-out), background-color 150ms ease; }
.ldu-settings-panel .dc-switch input:checked + .dc-slider { border-color: var(--tertiary, #3b8ce0); background: var(--tertiary, #2d7ed2); }
.ldu-settings-panel .dc-switch input:checked + .dc-slider::before { transform: translateX(18px); background: #fff; }

.ldu-settings-panel .dc-pills { display: inline-flex; flex: none; padding: 2px; border: 1px solid var(--ldu-border); border-radius: 4px; background: var(--ldu-surface-muted); }
.ldu-settings-panel .dc-pill-btn { padding: 3px 9px; border: 0; border-radius: 2px; background: transparent; color: var(--primary-medium, #8b949e); cursor: pointer; font: inherit; font-size: var(--font-down-2, .75rem); font-weight: 500; transition: background-color 100ms ease, color 100ms ease, transform 100ms ease; }
.ldu-settings-panel .dc-pill-btn:hover { color: var(--ldu-text); }
.ldu-settings-panel .dc-pill-btn.active { background: color-mix(in srgb, var(--ldu-text) 10%, var(--ldu-surface-muted)); color: var(--ldu-text); font-weight: 600; }

.ldu-settings-panel .dc-range-group { display: flex; min-width: 0; flex: none; align-items: center; gap: 10px; }
.ldu-settings-panel .dc-range { width: 100px; height: 4px; margin: 0; border-radius: 2px; outline: 0; appearance: none; background: color-mix(in srgb, var(--primary-medium, #777) 42%, transparent); cursor: pointer; }
.ldu-settings-panel .dc-range::-webkit-slider-thumb { width: 14px; height: 14px; border: 0; border-radius: 2px; appearance: none; background: var(--ldu-accent); cursor: pointer; }
.ldu-settings-panel .dc-range::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 2px; background: var(--ldu-accent); cursor: pointer; }
.ldu-settings-panel .dc-range-number { min-width: 16px; color: var(--ldu-accent); font-family: ui-monospace, monospace; font-size: var(--font-down-1, .875rem); font-weight: 700; text-align: right; font-variant-numeric: tabular-nums; }

.ldu-settings-panel .dc-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex: none; padding: 12px 20px; border-top: 1px solid var(--ldu-border); background: var(--ldu-surface-muted); }
.ldu-settings-panel .dc-btn { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border: 1px solid var(--ldu-border); border-radius: 4px; background: color-mix(in srgb, var(--ldu-text) 5%, var(--ldu-surface-muted)); color: var(--ldu-text); cursor: pointer; font: inherit; font-size: var(--font-down-2, .8rem); font-weight: 500; text-decoration: none; white-space: nowrap; transition: background-color 120ms ease, transform 120ms var(--ldu-ease-out); }
.ldu-settings-panel .ldu-update-available,
.ldu-settings-host .ldu-update-available { border-color: #ffd43b; animation: ldu-update-pulse 1.6s ease-in-out infinite; }
@keyframes ldu-update-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgb(255 212 59 / 0%); }
  50% { box-shadow: 0 0 0 4px rgb(255 212 59 / 36%); }
}
@media (prefers-reduced-motion: reduce) {
  .ldu-settings-panel .ldu-update-available,
  .ldu-settings-host .ldu-update-available { animation: none; box-shadow: 0 0 0 3px rgb(255 212 59 / 32%); }
}
.ldu-settings-panel .dc-btn:hover { border-color: var(--primary-medium, #777); background: var(--primary-low, #2a2d32); }
.ldu-settings-panel .dc-btn-ghost { border-color: transparent; background: transparent; color: var(--primary-medium, #8b949e); }
.ldu-settings-panel .dc-btn-ghost:hover { border-color: transparent; background: color-mix(in srgb, var(--danger, #e45735) 10%, transparent); color: var(--danger, #e45735); }
.ldu-settings-panel .dc-footer-right { position: relative; display: flex; gap: 8px; }
/* The update menu anchors to .dc-footer-right (position: relative, flush with
   the panel's right edge), not to the narrower button wrap: a 400px menu opened
   from the leftmost footer button would otherwise extend past the panel's left
   edge and be clipped by its overflow: hidden. */
.ldu-settings-panel .ldu-update-wrap { position: static; }
.ldu-settings-panel .dc-dropdown-menu.ldu-update-menu {
  right: 0;
  box-sizing: border-box;
  width: min(400px, calc(100vw - 24px));
  min-width: 0;
  max-width: none;
  gap: 10px;
  padding: 16px;
  border-radius: 8px;
}
.ldu-settings-panel .ldu-update-summary {
  display: grid;
  gap: 8px;
  color: var(--ldu-text);
  font-size: var(--font-down-1, .875rem);
  line-height: 1.55;
}
.ldu-settings-panel .ldu-update-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ldu-settings-panel .ldu-update-title { font-size: var(--font-0, 1rem); font-weight: 700; }
.ldu-settings-panel .ldu-update-version {
  padding: 2px 8px;
  border: 1px solid color-mix(in srgb, #ffd43b 55%, var(--ldu-border));
  border-radius: 999px;
  background: color-mix(in srgb, #ffd43b 12%, transparent);
  color: color-mix(in srgb, #ffd43b 78%, var(--ldu-text));
  font-size: var(--font-down-2, .75rem);
  font-weight: 700;
}
.ldu-settings-panel .ldu-update-date { color: var(--primary-medium, #8b949e); font-size: var(--font-down-2, .75rem); }
.ldu-settings-panel .ldu-update-changelog { margin: 0; padding-left: 20px; text-align: left; }
.ldu-settings-panel .ldu-update-changelog li + li { margin-top: 6px; }
.ldu-settings-panel .ldu-update-changelog li::marker { color: var(--ldu-accent); }
.ldu-settings-panel .ldu-update-link {
  display: flex;
  min-height: 34px;
  align-items: center;
  justify-content: center;
  background: var(--ldu-accent);
  color: #fff;
  font-size: var(--font-down-1, .875rem);
  font-weight: 600;
  text-align: center;
}
.ldu-settings-panel .ldu-donate-wrap { position: relative; }
.ldu-settings-panel .dc-dropdown-menu { position: absolute; right: 0; bottom: calc(100% + 6px); z-index: 2; display: flex; min-width: 100px; flex-direction: column; padding: 4px; border: 1px solid var(--ldu-border); border-radius: 4px; background: var(--ldu-surface-muted); box-shadow: 0 6px 18px rgb(0 0 0 / 50%); }
.ldu-settings-panel .dc-dropdown-menu[hidden] { display: none; }
.ldu-settings-panel .dc-dropdown-item { display: block; width: 100%; padding: 6px 10px; border: 0; border-radius: 2px; background: transparent; color: var(--ldu-text); cursor: pointer; font: inherit; font-size: var(--font-down-2, .75rem); text-align: left; text-decoration: none; }
.ldu-settings-panel .dc-dropdown-item:hover { background: var(--ldu-accent); color: #fff; }

.ldu-settings-panel :is(.dc-close-btn, .dc-pill-btn, .dc-btn, .dc-dropdown-item):active { transform: scale(.97); }

@media (max-width: 560px) {
  .ldu-settings-panel .dc-header,
  .ldu-settings-panel .dc-body,
  .ldu-settings-panel .dc-footer { padding-inline: 12px; }
  .ldu-settings-panel .dc-row { gap: 10px; }
  .ldu-settings-panel .dc-item-desc { font-size: var(--font-down-2, .75rem); }
  .ldu-settings-panel .dc-range { width: 82px; }
  .ldu-settings-panel .dc-footer { align-items: flex-start; flex-wrap: wrap; }
  .ldu-settings-panel .dc-footer-right { flex-wrap: wrap; justify-content: flex-end; }
}

@media (max-height: 820px) and (min-width: 561px) {
  .ldu-settings-panel .dc-header { padding-block: 9px; }
  .ldu-settings-panel .dc-body { padding-block: 9px; }
  .ldu-settings-panel .dc-group { margin-bottom: 10px; }
  .ldu-settings-panel .dc-group-title { padding-bottom: 4px; margin-bottom: 2px; }
  .ldu-settings-panel .dc-row { padding-block: 5px; }
  .ldu-settings-panel .dc-label-box { gap: 1px; }
  .ldu-settings-panel .dc-item-desc { line-height: 1.2; }
  .ldu-settings-panel .dc-footer { padding-block: 8px; }
}

.ldu-settings-panel :is(button, a, select, input):focus-visible {
  outline: 2px solid var(--ldu-accent);
  outline-offset: 2px;
}

.ldu-credit-host {
  display: flex;
  align-items: center;
  list-style: none;
}

.ldu-credit-button {
  display: flex;
  height: 26px;
  min-width: 53px;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin: 0 8px 0 0;
  padding: 4px 8px;
  border: 1px solid var(--primary-medium, #838383);
  border-radius: 4px;
  background: transparent;
  box-sizing: border-box;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  white-space: nowrap;
}

.ldu-credit-button.is-loading,
.ldu-credit-button.is-neutral { color: var(--primary-medium, #6b7280); }
.ldu-credit-button.is-positive { color: #10b981; }
.ldu-credit-button.is-negative { color: var(--danger, #ef4444); }

@media (hover: hover) and (pointer: fine) {
  .ldu-credit-button:hover { background: var(--primary-low, rgb(255 255 255 / 12%)); }
}

.ldu-credit-tooltip {
  position: fixed;
  z-index: 1000002;
  padding: 8px 10px;
  border: 1px solid var(--ldu-border);
  border-radius: 6px;
  background: var(--ldu-text);
  box-shadow: 0 6px 18px rgb(0 0 0 / 18%);
  color: var(--ldu-surface);
  font-size: var(--font-down-1, .875rem);
  line-height: 1.5;
  pointer-events: none;
  white-space: pre;
}

.ldu-credit-tooltip[hidden] { display: none; }

.ldu-action-toast {
  position: fixed;
  z-index: 10001;
  left: 50%;
  bottom: max(24px, env(safe-area-inset-bottom));
  translate: -50% 0;
  max-width: min(420px, calc(100vw - 32px));
  padding: 9px 14px;
  border: 1px solid color-mix(in srgb, var(--success, #2e7d32) 35%, var(--ldu-border));
  border-radius: 8px;
  background: var(--ldu-surface);
  color: var(--ldu-text);
  box-shadow: 0 8px 28px rgb(0 0 0 / .2);
  font-size: var(--font-down-1, .875rem);
}

.ldu-action-toast.is-error {
  border-color: color-mix(in srgb, var(--ldu-danger) 45%, var(--ldu-border));
  color: var(--ldu-danger);
}

@media (prefers-reduced-motion: reduce) {
  .ldu-icon-button,
  .ldu-resize-handle::after,
  .ldu-settings-panel,
  .ldu-settings-reset,
  .ldu-settings-action,
  .ldu-donate-menu a { transition-duration: 0ms !important; }
}

/* Force the topic timeline (jump-to-post scroller + footer controls) to stay
   visible even on narrow viewports. Discourse hides .topic-navigation entirely
   when the viewport drops below its desktop breakpoint (924px) or when the
   page is zoomed-in, leaving an empty column on the right. It does that by
   collapsing .container.posts to a single-column grid ("posts") and adding
   display: none to .timeline-container:not(.timeline-fullscreen). We reverse
   both. */
html:not([data-ldu-embedded-list="true"]) .container.posts {
  grid-template-areas: "posts timeline" !important;
  grid-template-columns: minmax(0, 1fr) minmax(7rem, max-content) !important;
}

@media screen and (width <= 924px) {
  html:not([data-ldu-embedded-list="true"]) .container.posts {
    grid-template-areas: "posts timeline" !important;
    grid-template-columns: minmax(0, 1fr) minmax(7rem, max-content) !important;
  }
  html:not([data-ldu-embedded-list="true"]) .topic-navigation {
    grid-area: timeline !important;
    display: block !important;
    min-width: 7rem !important;
    width: auto !important;
  }
  html:not([data-ldu-embedded-list="true"]) .timeline-container,
  html:not([data-ldu-embedded-list="true"]) .topic-timeline {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
  }
  html:not([data-ldu-embedded-list="true"]) .timeline-container:not(.timeline-fullscreen) {
    display: block !important;
  }
}

html:not([data-ldu-embedded-list="true"]) .topic-navigation {
  display: block !important;
  min-width: 7rem !important;
  width: 100% !important;
}

html:not([data-ldu-embedded-list="true"]) .timeline-container,
html:not([data-ldu-embedded-list="true"]) .topic-timeline {
  display: block !important;
  width: 100% !important;
  min-width: 0 !important;
}

html:not([data-ldu-embedded-list="true"]) .timeline-container:not(.timeline-fullscreen) {
  display: block !important;
}

html:not([data-ldu-embedded-list="true"]) .timeline-footer-controls {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: .35rem !important;
}

html:not([data-ldu-embedded-list="true"]) .timeline-footer-controls .btn,
html:not([data-ldu-embedded-list="true"]) .timeline-footer-controls .d-button,
html:not([data-ldu-embedded-list="true"]) .timeline-footer-controls .topic-notifications-button,
html:not([data-ldu-embedded-list="true"]) .timeline-footer-controls .topic-notifications-button > button {
  display: inline-flex !important;
  visibility: visible !important;
}

/* Respect footers hidden by other layers: the threaded-reader script (\u697C\u4E2D\u697C)
   keeps a duplicate .timeline-footer-controls hidden inside .ldt-native-timeline
   via its own display:none. The forcing rules above out-rank that hide and would
   overlap its copy with the native buttons and the reader status line, so keep
   that footer hidden regardless. */
html:not([data-ldu-embedded-list="true"]) .ldt-native-timeline .timeline-footer-controls {
  display: none !important;
}

${q}
`,it=`
:root {
  --ldu-sidebar-width: 216px;
  --ldu-topic-track: 0.65fr;
  --ldu-list-track: 0.35fr;
  --ldu-header-height: var(--header-height, 0px);
  --ldu-border: var(--primary-low, #d9d9d9);
  --ldu-surface: var(--secondary, #fff);
  --ldu-surface-muted: var(--primary-very-low, #f5f5f5);
  --ldu-text: var(--primary, #222);
  --ldu-accent: var(--tertiary, #0088cc);
  --ldu-danger: var(--danger, #d04437);
  --ldu-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
}

html[data-ldu-hide-notices="true"] #global-notice-alert-global-notice,
html[data-ldu-hide-posters="true"] #main-outlet .topic-list .posters,
html[data-ldu-hide-category-badges="true"] #main-outlet .topic-list .badge-category__wrapper,
html[data-ldu-hide-tags="true"] #main-outlet .topic-list a.discourse-tag {
  display: none !important;
}

html[data-ldu-low-end="true"] *,
html[data-ldu-low-end="true"] *::before,
html[data-ldu-low-end="true"] *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}

html[data-ldu-embedded-topic="true"] #d-sidebar,
html[data-ldu-embedded-topic="true"] .sidebar-wrapper,
html[data-ldu-embedded-topic="true"] .d-header,
html[data-ldu-embedded-list="true"] #d-sidebar,
html[data-ldu-embedded-list="true"] .sidebar-wrapper,
html[data-ldu-embedded-list="true"] .d-header {
  display: none !important;
}

html[data-ldu-embedded-list="true"],
html[data-ldu-embedded-list="true"] body {
  overflow-x: hidden !important;
  overflow-y: auto !important;
}

html[data-ldu-embedded-list="true"] #main-container,
html[data-ldu-embedded-list="true"] #main-outlet-wrapper,
html[data-ldu-embedded-list="true"] #main-outlet {
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
  box-sizing: border-box !important;
}

html[data-ldu-embedded-list="true"] #main-outlet-wrapper {
  display: block !important;
  padding: 0 !important;
}

html[data-ldu-embedded-list="true"] #main-outlet {
  padding: 0 10px max(12px, env(safe-area-inset-bottom)) !important;
  container-type: inline-size;
}

html[data-ldu-embedded-topic="true"] #main-container,
html[data-ldu-embedded-topic="true"] #main-outlet,
html[data-ldu-embedded-topic="true"] .post-stream,
html[data-ldu-embedded-topic="true"] .topic-post,
html[data-ldu-embedded-topic="true"] .topic-body {
  width: 100% !important;
  max-width: none !important;
  margin-inline: 0 !important;
  box-sizing: border-box !important;
}

html[data-ldu-embedded-topic="true"] #main-outlet-wrapper {
  width: 100% !important;
  max-width: none !important;
  grid-template-columns: minmax(0, 1fr) !important;
  grid-template-areas: "content" !important;
}

html[data-ldu-embedded-topic="true"] #main-outlet {
  grid-area: content !important;
  padding: 12px clamp(12px, 3vw, 40px) max(12px, env(safe-area-inset-bottom)) !important;
}

html[data-ldu-embedded-topic="true"] .container.posts {
  width: 100% !important;
  max-width: none !important;
  grid-template-columns: minmax(0, 1fr) minmax(7.5rem, 16%) !important;
  grid-template-areas: "posts timeline" !important;
}

html[data-ldu-embedded-topic="true"] .topic-navigation {
  display: block !important;
  grid-area: timeline !important;
  min-width: 0 !important;
  margin-inline-start: clamp(.35rem, 1vw, .75rem) !important;
}

html[data-ldu-embedded-topic="true"] .timeline-container,
html[data-ldu-embedded-topic="true"] .topic-timeline {
  display: block !important;
  width: 100% !important;
  min-width: 0 !important;
}

html[data-ldu-embedded-topic="true"] .timeline-footer-controls {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: .35rem !important;
  align-items: stretch !important;
}

html[data-ldu-embedded-topic="true"] .timeline-footer-controls .ldu-owner-toggle,
html[data-ldu-embedded-topic="true"] .timeline-footer-controls .show-summary,
html[data-ldu-embedded-topic="true"] .timeline-footer-controls .top-replies {
  grid-column: 1 / -1 !important;
  width: 100% !important;
}

html[data-ldu-embedded-topic="true"] .timeline-footer-controls .reply-to-post,
html[data-ldu-embedded-topic="true"] .timeline-footer-controls .topic-notifications-button,
html[data-ldu-embedded-topic="true"] .timeline-footer-controls .topic-notifications-button > button {
  width: 100% !important;
}

html[data-ldu-embedded-topic="true"] .ldt-native-timeline .timeline-footer-controls {
  display: none !important;
}

${q}
`;function F(e=document){let i=e.getElementById(Y);if(i instanceof HTMLStyleElement)return i;let a=e.createElement("style");return a.id=Y,a.textContent=it,(e.head??e.documentElement).append(a),a}function nt(e){return e==="linux.do"||e.endsWith(".linux.do")?!0:globalThis.window?.__LDU_TEST_MODE__===!0&&(e==="localhost"||e==="127.0.0.1")}function x(e,i="https://linux.do/"){let a;try{a=new URL(e,i)}catch{return null}if(!nt(a.hostname))return null;let l=a.pathname.split("/").filter(Boolean),d=l.findIndex(p=>p==="t"||p==="n");if(d<0)return null;let s=l.findIndex((p,g)=>g>d&&/^\d+$/.test(p));if(s<0)return null;let u=l[s+1]&&/^\d+$/.test(l[s+1])?Number(l[s+1]):void 0;return{url:a,topicId:l[s],...u?{postNumber:u}:{}}}function D(e,i){let a=x(e,i),l=x(i,i);return!!(a&&(!l||a.topicId!==l.topicId))}var X={ownerOnlyEnabled:!1,minimalHidePosters:!1,minimalHideNotices:!1,minimalHideCategoryBadges:!1,minimalHideTags:!1,lowEndOptimizationEnabled:!1};function $(e){let i=e?.getAttribute("data-ldu-page-tools");if(!i)return null;try{let a=JSON.parse(i);return!a||typeof a!="object"?null:B(a)}catch{return null}}function B(e){let i=e.base64Enabled!==!1;return{ownerOnlyEnabled:e.ownerOnlyEnabled===!0,minimalHidePosters:e.minimalHidePosters===!0,minimalHideNotices:e.minimalHideNotices===!0,minimalHideCategoryBadges:e.minimalHideCategoryBadges===!0,minimalHideTags:e.minimalHideTags===!0,lowEndOptimizationEnabled:e.lowEndOptimizationEnabled===!0,base64Enabled:i,autoBase64Enabled:typeof e.autoBase64Enabled=="boolean"?e.autoBase64Enabled:i,externalLinksEnabled:e.externalLinksEnabled===!0}}function S(e){return e.autoBase64Enabled??e.base64Enabled!==!1}function G(e,i,a){M(e,"lduHidePosters",a.minimalHidePosters),M(e,"lduHideNotices",a.minimalHideNotices),M(e,"lduHideCategoryBadges",a.minimalHideCategoryBadges),M(e,"lduHideTags",a.minimalHideTags),M(e,"lduLowEnd",a.lowEndOptimizationEnabled&&at(i))}function J(e,i){return e.ownerOnlyEnabled===i.ownerOnlyEnabled&&e.minimalHidePosters===i.minimalHidePosters&&e.minimalHideNotices===i.minimalHideNotices&&e.minimalHideCategoryBadges===i.minimalHideCategoryBadges&&e.minimalHideTags===i.minimalHideTags&&e.lowEndOptimizationEnabled===i.lowEndOptimizationEnabled&&e.base64Enabled!==!1==(i.base64Enabled!==!1)&&S(e)===S(i)&&e.externalLinksEnabled===!0==(i.externalLinksEnabled===!0)}function M(e,i,a){let l=String(a);e.dataset[i]!==l&&(e.dataset[i]=l)}function at(e){let i=e.hardwareConcurrency,a=e.deviceMemory;return Number.isFinite(i)&&i<=4||typeof a=="number"&&Number.isFinite(a)&&a<=4}var I=class{constructor(i={}){this.options=i;this.win=i.window??window,this.doc=i.document??document}config={...X};active=!0;stopped=!1;ownerInstaller=null;ownerController=null;ownerLoad=null;win;doc;setConfig(i){if(this.stopped)return;let a={...this.config,...i};J(this.config,a)||(this.config=a,this.applyStaticModes(),this.ownerController?.setConfig?.({ownerOnlyEnabled:a.ownerOnlyEnabled,base64Enabled:a.base64Enabled!==!1,autoBase64Enabled:S(a),externalLinksEnabled:a.externalLinksEnabled===!0}),this.syncOwnerView())}setActive(i){this.stopped||this.active===i||(this.active=i,this.syncOwnerView())}stop(){this.stopped||(this.stopped=!0,this.ownerController?.stop(),this.ownerController=null,delete this.doc.documentElement.dataset.lduHidePosters,delete this.doc.documentElement.dataset.lduHideNotices,delete this.doc.documentElement.dataset.lduHideCategoryBadges,delete this.doc.documentElement.dataset.lduHideTags,delete this.doc.documentElement.dataset.lduLowEnd)}applyStaticModes(){G(this.doc.documentElement,this.win.navigator,this.config)}wantsOwnerView(){return this.active&&this.ownerViewConfigured()}ownerViewConfigured(){return this.options.allowOwnerView!==!1&&this.config.ownerOnlyEnabled&&typeof this.options.loadOwnerView=="function"}syncOwnerView(){if(!this.ownerViewConfigured()){this.ownerController?.stop(!0),this.ownerController=null;return}if(!this.active){this.ownerController?.setActive(!1);return}if(this.ownerController){this.ownerController.setActive(!0);return}if(this.ownerInstaller){this.installOwnerView(this.ownerInstaller);return}if(!this.ownerLoad)try{let i=this.options.loadOwnerView();if(!(i instanceof Promise)){this.ownerInstaller=i,this.installOwnerView(i);return}this.ownerLoad=i.then(a=>(this.ownerInstaller=a,this.wantsOwnerView()&&this.installOwnerView(a),a)).catch(a=>(console.error("[Linux Do Ultimate] Owner view runtime failed to load",a),null)).finally(()=>{this.ownerLoad=null})}catch(i){console.error("[Linux Do Ultimate] Owner view runtime failed to load",i)}}installOwnerView(i){!this.wantsOwnerView()||this.ownerController||(this.ownerController=i({window:this.win,document:this.doc,...this.options.isEmbedded!==void 0?{isEmbedded:this.options.isEmbedded}:{},...this.options.isSplitHost?{isSplitHost:this.options.isSplitHost}:{},base64Enabled:this.config.base64Enabled!==!1,autoBase64Enabled:S(this.config),externalLinksEnabled:this.config.externalLinksEnabled===!0}),this.ownerController.setActive(!0))}};var Q=300;function Z(e={}){let i=window.name,a=i.startsWith("ldu-list:");if(!a&&!i.startsWith("ldu-topic:"))return;let l=e.initialPageToolsConfig??$(window.frameElement);if(a){rt(i.slice(9),e,l);return}let d=i.slice(10);document.documentElement.dataset.lduEmbeddedTopic="true",F(document);let s=new I({isEmbedded:!0,...e.loadOwnerView?{loadOwnerView:e.loadOwnerView}:{}});l&&s.setConfig(l);let u=null,p=null,g="",v=location.href,y=document.title,f=!1,k="double",c=!1,w=null,h=!1,m=t=>{h&&t==="ldu:frame-state"||(u!==null&&window.clearTimeout(u),p=t,u=window.setTimeout(()=>{if(u=null,p=null,h&&t==="ldu:frame-state")return;let o={type:t,tabId:d};(t==="ldu:frame-ready"||g!==location.href)&&(g=location.href,o.url=location.href,o.title=document.title),window.parent.postMessage(o,location.origin)},t==="ldu:frame-ready"?0:120))};window.addEventListener("scroll",()=>{g!==location.href&&m("ldu:frame-state")},{passive:!0}),window.addEventListener("load",()=>m("ldu:frame-ready"),{once:!0}),document.addEventListener("DOMContentLoaded",()=>m("ldu:frame-ready"),{once:!0}),window.addEventListener("popstate",()=>m("ldu:frame-state"));let z=new MutationObserver(()=>{if(h)return;let t=v!==location.href,o=y!==document.title;!t&&!o||(v=location.href,y=document.title,m("ldu:frame-state"))}),V=()=>z.observe(document.documentElement,{childList:!0,subtree:!0});V();let E=()=>{w!==null&&window.clearTimeout(w),w=null},L=new Set,P=new Set,A=()=>{for(let o of document.querySelectorAll("audio, video"))if(!(o.paused||o.ended)){L.add(o);try{o.pause()}catch{}}let t=document;for(let o of t.getAnimations?.()??[])if(o.playState==="running"){P.add(o);try{o.pause()}catch{}}},n=()=>{for(let t of L)if(t.isConnected)try{t.play().catch(()=>{})}catch{}L.clear();for(let t of P)try{t.play()}catch{}P.clear()},r=t=>{if(h!==t){if(h=t,s.setActive(!t),t){document.documentElement.dataset.lduSoftFrozen="true",u!==null&&p==="ldu:frame-state"&&(window.clearTimeout(u),u=null,p=null),E(),z.disconnect(),A();return}delete document.documentElement.dataset.lduSoftFrozen,v=location.href,y=document.title,V(),n(),m("ldu:frame-state")}},b=t=>{let o=t instanceof Element?t.closest("a[href]"):null;return!o||!/^https?:/i.test(o.href)||x(o.href)||new URL(o.href,location.href).origin===location.origin||t instanceof Element&&t.closest("img, picture, .lightbox-wrapper")||o.matches(".lightbox")||o.querySelector("img, picture")||o.closest("button, [role=button], .btn, .d-button, input, textarea, select")?null:o},C=t=>{let o=t instanceof Element?t.closest("a[href]"):null;return!o||!D(o.href,location.href)||o.closest("button, [role=button], .btn, .d-button, input, textarea, select")?null:o},j=t=>{let o=t instanceof Element?t.closest("a[href]"):null;return!o||!/^https?:/i.test(o.href)||new URL(o.href,location.href).origin!==location.origin||x(o.href)||o.closest("button, [role=button], .btn, .d-button, input, textarea, select")?null:o},et=t=>{let o=x(t.href,location.href);window.parent.postMessage({type:"ldu:topic-open",tabId:d,url:t.href,title:t.textContent?.trim()||(o?`\u4E3B\u9898 ${o.topicId}`:""),...o?.postNumber?{postNumber:o.postNumber}:{}},location.origin)},U=t=>{let o=t.getBoundingClientRect();window.parent.postMessage({type:"ldu:preview-open",tabId:d,url:t.href,anchorRect:{left:o.left,top:o.top,right:o.right,bottom:o.bottom,width:o.width,height:o.height}},location.origin)},W=t=>t.button===0&&!t.ctrlKey&&!t.metaKey&&!t.shiftKey&&!t.altKey;window.addEventListener("message",t=>{if(t.source!==window.parent||t.origin!==location.origin)return;let o=t.data;if(o?.type==="ldu:frame-lifecycle"){r(o.active!==!0);return}if(o?.type==="ldu:bookmark"){let H=typeof o.topicId=="string"&&/^\d+$/.test(o.topicId)?o.topicId:null,T=document.querySelector('meta[name="csrf-token"]')?.content;if(!H||!T){window.parent.postMessage({type:"ldu:bookmark-result",tabId:d,ok:!1,message:"\u6DFB\u52A0\u4E66\u7B7E\u5931\u8D25"},location.origin);return}let ot=new URLSearchParams({bookmarkable_type:"Topic",bookmarkable_id:H});fetch("/bookmarks.json",{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","X-CSRF-Token":T,"X-Requested-With":"XMLHttpRequest"},body:ot}).then(async O=>{if(!O.ok){let K="\u6DFB\u52A0\u4E66\u7B7E\u5931\u8D25";try{let N=await O.json();Array.isArray(N.errors)&&typeof N.errors[0]=="string"&&(K=N.errors[0])}catch{}throw new Error(K)}window.parent.postMessage({type:"ldu:bookmark-result",tabId:d,ok:!0,message:"\u5DF2\u6DFB\u52A0\u5230\u4E66\u7B7E"},location.origin)}).catch(O=>{window.parent.postMessage({type:"ldu:bookmark-result",tabId:d,ok:!1,message:O instanceof Error&&O.message?O.message:"\u6DFB\u52A0\u4E66\u7B7E\u5931\u8D25"},location.origin)});return}if(o?.type==="ldu:page-tools-config"){s.setConfig(B(o));return}o?.type==="ldu:preview-config"&&(f=o.enabled===!0,k=o.clickMode==="single"?"single":"double",f||E())}),document.addEventListener("pointerdown",t=>{window.parent.postMessage({type:"ldu:frame-interaction",tabId:d},location.origin),f&&k==="double"&&t.detail>=2&&E()},!0);let _=null,R=()=>{_===null&&(window.parent.postMessage({type:"ldu:frame-interaction",tabId:d},location.origin),_=window.setTimeout(()=>{_=null},120))};window.addEventListener("wheel",R,{passive:!0,capture:!0}),window.addEventListener("touchstart",R,{passive:!0,capture:!0}),document.addEventListener("keydown",t=>{["ArrowDown","ArrowUp","PageDown","PageUp","Home","End","Space"].includes(t.key)&&R()},!0),document.addEventListener("click",t=>{if(c||!W(t))return;let o=C(t.target);if(o){t.preventDefault(),t.stopImmediatePropagation(),et(o);return}let H=j(t.target);if(H){t.preventDefault(),t.stopImmediatePropagation(),window.parent.postMessage({type:"ldu:list-navigate",tabId:d,url:H.href},location.origin);return}if(!f)return;let T=b(t.target);if(T){if(t.preventDefault(),t.stopImmediatePropagation(),k==="single"){U(T);return}E(),!(t.detail>=2)&&(w=window.setTimeout(()=>{if(w=null,!!T.isConnected){c=!0;try{T.click()}finally{c=!1}}},Q))}},!0),document.addEventListener("dblclick",t=>{if(!f||k!=="double"||!W(t))return;let o=b(t.target);o&&(E(),t.preventDefault(),t.stopImmediatePropagation(),U(o))},!0),document.addEventListener("keydown",t=>{!f||t.key!=="Escape"||window.parent.postMessage({type:"ldu:preview-dismiss",tabId:d},location.origin)},!0),m("ldu:frame-ready")}function rt(e,i,a){document.documentElement.dataset.lduEmbeddedList="true",F(document);let l=new I({isEmbedded:!0,allowOwnerView:!1,...i.loadOwnerView?{loadOwnerView:i.loadOwnerView}:{}});a&&l.setConfig(a);let d=null,s=null,u=!1,p=null,g=!1,v="double",y=!1,f="",k="",c=n=>{d!==null&&window.clearTimeout(d),d=window.setTimeout(()=>{d=null;let r={type:n,frameId:e,url:location.href,title:document.title,scrollY:window.scrollY};f=location.href,k=document.title,window.parent.postMessage(r,location.origin)},n==="ldu:list-ready"?0:100)},w=()=>{if(document.readyState==="loading")return!1;let n=document.querySelector("#main-outlet");return n?[...n.children].some(r=>!r.matches(".loading-container, .spinner, .spinner-container, .loading-indicator")):!1},h=()=>{u||p!==null||!w()||(p=window.setTimeout(()=>{p=null,!(u||!w())&&(u=!0,window.parent.postMessage({type:"ldu:list-visual-ready",frameId:e,url:location.href,title:document.title,scrollY:window.scrollY},location.origin))},0))},m=()=>{s!==null&&window.clearTimeout(s),s=null},z=n=>n.button===0&&!n.ctrlKey&&!n.metaKey&&!n.shiftKey&&!n.altKey,V=n=>{let r=n instanceof Element?n.closest("a[href]"):null;return!r||!D(r.href,location.href)||r.closest("button, [role=button], .btn, .d-button, input, textarea, select")?null:r},E=n=>{if(!(n instanceof Element)||n.closest("a[href], button, [role=button], [role=link], input, textarea, select, label, summary, [contenteditable=true]"))return null;let r=window.getSelection?.();if(r&&!r.isCollapsed)return null;let b=n.closest(".topic-list-item[data-topic-id]"),C=b?.querySelector("a.title.raw-topic-link[href], .main-link a.title[href], a.raw-topic-link[href]")??null;return!b||!C||!D(C.href,location.href)?null:x(C.href,location.href)?.topicId===b.dataset.topicId?C:null},L=n=>{let r=n instanceof Element?n.closest("a[href]"):null;return!r||!/^https?:/i.test(r.href)||x(r.href)||new URL(r.href,location.href).origin===location.origin||n instanceof Element&&n.closest("img, picture, .lightbox-wrapper")||r.matches(".lightbox")||r.querySelector("img, picture")||r.closest("button, [role=button], .btn, .d-button, input, textarea, select")?null:r},P=n=>{let r=x(n.href,location.href);window.parent.postMessage({type:"ldu:list-topic-open",frameId:e,url:n.href,topicId:r?.topicId,postNumber:r?.postNumber,topicTitle:n.textContent?.trim()||(r?`\u4E3B\u9898 ${r.topicId}`:"")},location.origin)},A=n=>{let r=n.getBoundingClientRect();window.parent.postMessage({type:"ldu:list-preview-open",frameId:e,url:n.href,anchorRect:{left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height}},location.origin)};window.addEventListener("message",n=>{if(n.source!==window.parent||n.origin!==location.origin)return;let r=n.data;if(r?.type==="ldu:page-tools-config"){l.setConfig(B(r));return}r?.type==="ldu:preview-config"&&(g=r.enabled===!0,v=r.clickMode==="single"?"single":"double",g||m())}),window.addEventListener("scroll",()=>c("ldu:list-state"),{passive:!0}),window.addEventListener("load",()=>{c("ldu:list-ready"),h()},{once:!0}),document.addEventListener("DOMContentLoaded",()=>{c("ldu:list-ready"),h()},{once:!0}),window.addEventListener("popstate",()=>c("ldu:list-state")),window.addEventListener("hashchange",()=>c("ldu:list-state")),document.addEventListener("pointerdown",()=>{window.parent.postMessage({type:"ldu:list-interaction",frameId:e},location.origin)},!0),new MutationObserver(()=>{h(),!(f===location.href&&k===document.title)&&c("ldu:list-state")}).observe(document.documentElement,{childList:!0,subtree:!0}),document.addEventListener("click",n=>{if(y||!z(n))return;let r=V(n.target)??E(n.target);if(r){n.preventDefault(),n.stopImmediatePropagation(),P(r);return}if(!g)return;let b=L(n.target);if(b){if(n.preventDefault(),n.stopImmediatePropagation(),v==="single"){A(b);return}m(),!(n.detail>=2)&&(s=window.setTimeout(()=>{if(s=null,!!b.isConnected){y=!0;try{b.click()}finally{y=!1}}},Q))}},!0),document.addEventListener("dblclick",n=>{if(!g||v!=="double"||!z(n))return;let r=L(n.target);r&&(m(),n.preventDefault(),n.stopImmediatePropagation(),A(r))},!0),document.addEventListener("keydown",n=>{n.key==="Escape"&&window.parent.postMessage({type:"ldu:list-preview-dismiss",frameId:e},location.origin)},!0),c("ldu:list-ready"),h()}var tt=window.name.startsWith("ldu-topic:")?import(chrome.runtime.getURL("topic-tools-runtime.js")):null;Z({...tt?{loadOwnerView:()=>tt.then(e=>e.installOwnerView)}:{}});document.getElementById("ldu-frame-bootstrap-style")?.remove();
