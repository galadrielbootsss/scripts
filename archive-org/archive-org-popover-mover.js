// ==UserScript==
// @name         Archive.org Popover Mover
// @namespace    http://tampermonkey.net/
// @version      0.3
// @description  Move archive.org summary popover to top-right corner and add toggle shortcut
// @author       You
// @match        *://archive.org/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
  "use strict";

  // Configuration
  const CONFIG = {
    popoverEnabled: true,
    toggleKey: "'", // Alt+'
    topRightX: 20, // pixels from right edge
    topRightY: 20, // pixels from top edge
    popoverWidth: 350, // approximate width for positioning
  };

  // Track popover state
  let popoversHidden = false;

  // Create style for the repositioned popover
  const style = document.createElement("style");
  style.textContent = `
    /* Archive.org Popover Repositioner */
    [data-popper-placement] {
      position: fixed !important;
      top: ${CONFIG.topRightY}px !important;
      right: ${CONFIG.topRightX}px !important;
      left: auto !important;
      bottom: auto !important;
      z-index: 10000 !important;
    }

    /* Hide popover when disabled */
    .archive-popover-hidden [data-popper-placement] {
      display: none !important;
    }

    /* Add visual indicator that popovers are hidden */
    .archive-popover-hidden::after {
      content: '(popovers hidden)';
      font-size: 12px;
      color: #999;
      position: fixed;
      bottom: 10px;
      right: 10px;
      z-index: 9999;
      background: #f0f0f0;
      padding: 5px 10px;
      border-radius: 4px;
      pointer-events: none;
    }
  `;

  // Function to toggle popover visibility
  function togglePopovers() {
    popoversHidden = !popoversHidden;

    if (popoversHidden) {
      document.documentElement.classList.add("archive-popover-hidden");
    } else {
      document.documentElement.classList.remove("archive-popover-hidden");
    }

    console.log(`Archive.org popovers ${popoversHidden ? "hidden" : "shown"}`);
  }

  // Handle keyboard shortcut
  document.addEventListener("keydown", (e) => {
    // Check for Alt+' (or Option+' on Mac)
    if ((e.altKey || e.metaKey) && e.key === CONFIG.toggleKey) {
      e.preventDefault();
      togglePopovers();
    }
  });

  // Wait for DOM to be ready and inject styles
  if (document.head) {
    document.head.appendChild(style);
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      document.head.appendChild(style);
    });
  }

  // Function to remove enablehoverpane attribute from tile-dispatcher elements
  function removeHoverPanes() {
    const tileDispatchers = document.querySelectorAll(
      "tile-dispatcher[enablehoverpane]",
    );
    tileDispatchers.forEach((tile) => {
      tile.removeAttribute("enablehoverpane");
    });
  }

  // Monitor for dynamically created popovers and remove enablehoverpane
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      // Check if new elements were added
      if (mutation.addedNodes.length) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Remove enablehoverpane from directly added tile-dispatcher
            if (
              node.tagName === "TILE-DISPATCHER" &&
              node.hasAttribute("enablehoverpane")
            ) {
              node.removeAttribute("enablehoverpane");
            }
            // Also check children for tile-dispatcher elements
            const tileDispatchers = node.querySelectorAll?.(
              "tile-dispatcher[enablehoverpane]",
            );
            if (tileDispatchers && tileDispatchers.length) {
              tileDispatchers.forEach((tile) => {
                tile.removeAttribute("enablehoverpane");
              });
            }
          }
        });
      }
    });
  });

  // Start observing the document for changes
  document.addEventListener("DOMContentLoaded", () => {
    removeHoverPanes(); // Remove any existing hover panes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  });

  // Also handle page load
  if (document.body) {
    removeHoverPanes(); // Remove any existing hover panes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  console.log("Archive.org Popover Mover loaded. Hover panes disabled.");
})();
