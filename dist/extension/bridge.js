"use strict";(()=>{function i(e){let t=e?.getAttribute("data-ldu-page-tools");if(!t)return null;try{let a=JSON.parse(t);return!a||typeof a!="object"?null:r(a)}catch{return null}}function r(e){let t=e.base64Enabled!==!1;return{ownerOnlyEnabled:e.ownerOnlyEnabled===!0,minimalHidePosters:e.minimalHidePosters===!0,minimalHideNotices:e.minimalHideNotices===!0,minimalHideCategoryBadges:e.minimalHideCategoryBadges===!0,minimalHideTags:e.minimalHideTags===!0,lowEndOptimizationEnabled:e.lowEndOptimizationEnabled===!0,base64Enabled:t,autoBase64Enabled:typeof e.autoBase64Enabled=="boolean"?e.autoBase64Enabled:t,externalLinksEnabled:e.externalLinksEnabled===!0}}function l(e,t,a){n(e,"lduHidePosters",a.minimalHidePosters),n(e,"lduHideNotices",a.minimalHideNotices),n(e,"lduHideCategoryBadges",a.minimalHideCategoryBadges),n(e,"lduHideTags",a.minimalHideTags),n(e,"lduLowEnd",a.lowEndOptimizationEnabled&&u(t))}function n(e,t,a){let o=String(a);e.dataset[t]!==o&&(e.dataset[t]=o)}function u(e){let t=e.hardwareConcurrency,a=e.deviceMemory;return Number.isFinite(t)&&t<=4||typeof a=="number"&&Number.isFinite(a)&&a<=4}var d=window.name,s=d.startsWith("ldu-list:")?"list":d.startsWith("ldu-topic:")?"topic":null;if(window.self!==window.top&&s&&!location.pathname.startsWith("/challenge")){let e=s==="list"?"lduEmbeddedList":"lduEmbeddedTopic";document.documentElement.dataset[e]="true";let t=i(window.frameElement);t&&l(document.documentElement,navigator,t);let a=document.createElement("style");a.id="ldu-frame-bootstrap-style",a.textContent=`
    html[data-ldu-embedded-list="true"] .d-header,
    html[data-ldu-embedded-list="true"] #d-sidebar,
    html[data-ldu-embedded-list="true"] .sidebar-wrapper,
    html[data-ldu-embedded-topic="true"] .d-header,
    html[data-ldu-embedded-topic="true"] #d-sidebar,
    html[data-ldu-embedded-topic="true"] .sidebar-wrapper { display: none !important; }

    html[data-ldu-hide-notices="true"] #global-notice-alert-global-notice,
    html[data-ldu-hide-posters="true"] #main-outlet .topic-list .posters,
    html[data-ldu-hide-category-badges="true"] #main-outlet .topic-list .badge-category__wrapper,
    html[data-ldu-hide-tags="true"] #main-outlet .topic-list a.discourse-tag { display: none !important; }

    html[data-ldu-low-end="true"] *,
    html[data-ldu-low-end="true"] *::before,
    html[data-ldu-low-end="true"] *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  `,document.documentElement.append(a),import(chrome.runtime.getURL("frame-runtime.js")).catch(m=>{a.remove(),delete document.documentElement.dataset[e],console.error("[Linux Do Ultimate] Frame runtime failed to load",m)})}})();
