// ==UserScript==
// @name         Dark Mode for @default.css
// @namespace    http://tampermonkey.net/
// @version      1.7
// @description  Apply dark mode to @default.css stylesheet
// @author       You
// @match        *://*/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function () {
  "use strict";

  // Dark mode color scheme
  const darkModeCSS = `
        /* Dark Mode - Overrides for @default.css */
        
        body {
            background-image: transparent!important;
            background-color: #1a1a1a !important;
            color: #e0e0e0 !important;
        }

        table, td {
          background-color: none !important;
        }

        table, .tablebg {
            background-color: #2a2a2a !important;
        }

        table.menu {
            background-color: #0f1a2e !important;
        }

        table.main, table.mainouter {
            background-color: transparent !important;
        }

        table.bottom {
            background: transparent !important;
        }

        .table--striped > tbody > tr:nth-child(2n+1) > td,
        .table--striped > tbody > tr:nth-child(2n+1) > th {
            background-color: #333333 !important;
        }

        .table--striped--double > tbody > tr:nth-child(4n) > td,
        .table--striped--double > tbody > tr:nth-child(4n) > th,
        .table--striped--double > tbody > tr:nth-child(4n-1) > td,
        .table--striped--double > tbody > tr:nth-child(4n-1) > th {
            background-color: #333333 !important;
        }

        td.label {
            color: #e0e0e0 !important;
        }

        .table--bordered {
            border-color: #444444 !important;
        }

        .table--bordered > thead > tr > th,
        .table--bordered > tbody > tr > th,
        .table--bordered > tfoot > tr > th,
        .table--bordered > thead > tr > td,
        .table--bordered > tbody > tr > td,
        .table--bordered > tfoot > tr > td {
            border-color: #444444 !important;
        }

        h1, h2, p {
            color: #e0e0e0 !important;
        }

        td {
            color: #e0e0e0 !important;
        }

        td.embedded {
            background-color: transparent !important;
        }

        td.text {
            background-color: transparent !important;
            color: #e0e0e0 !important;
        }

        td.comment {
            background-color: transparent !important;
            color: #e0e0e0 !important;
        }

        td.colhead, td.colheadblank, thead {
            background-color: #2c3e50 !important;
            color: #ffffff !important;
        }

        td.colhead:hover {
            background-color: #34495e !important;
        }

        td.rowhead {
            color: #e0e0e0 !important;
        }

        td.clear {
            background: transparent !important;
        }

        font.gray {
            color: #999999 !important;
        }

        a:link, a:visited {
            color: #64b5f6 !important;
        }

        a:hover {
            color: #ff6b6b !important;
        }

        a.altlink:link, a.altlink:visited {
            color: #64b5f6 !important;
        }

        a.altlink:hover {
            color: #ff6b6b !important;
        }

        a.altlink.afk {
            color: #999999 !important;
        }

        a.panel:link, a.panel:visited {
            color: #ffffff !important;
        }

        a.panel:hover {
            color: #ffd700 !important;
        }

        a.req:link, a.req:visited {
            color: #ff6b6b !important;
        }

        a.req:hover {
            color: #64b5f6 !important;
        }

        a.my:link, a.my:visited {
            color: #64b5f6 !important;
        }

        a.my:hover {
            color: #81c3f7 !important;
        }

        a.altlink_blue:link, a.altlink_blue:visited {
            color: #64b5f6 !important;
        }

        a.altlink_blue:hover {
            color: #81c3f7 !important;
        }

        a.altlink_green:link, a.altlink_green:visited {
            color: #4caf50 !important;
        }

        a.altlink_green:hover {
            color: #66bb6a !important;
        }

        input, select, textarea {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        input::placeholder, textarea::placeholder {
            color: #999999 !important;
        }

        #allgenres {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
        }

        a.catlink:hover {
            color: #ff9999 !important;
        }

        .oddrow {
            background-color: #252525 !important;
        }

        .snatchedrow {
            background-color: #4a2a4a !important;
        }

        .featuredrow, .freeleechrow {
            background-color: #3a3a1a !important;
        }

        .deadrow, .deadrow a {
            color: #888888 !important;
        }

        .deadrow a:hover {
            color: #ff6b6b !important;
        }

        #upside {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        #upright {
            background-color: #1f1f1f !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        #bbcodecontrols {
            background-color: #2a2a2a !important;
        }

        .replybutton {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
            border-color: #4caf50 !important;
        }

        .replybutton:hover {
            color: #ff6b6b !important;
            border-color: #ff6b6b !important;
        }

        #sorted {
            background-color: #8b4444 !important;
        }

        span.spoil {
            color: #1a1a1a !important;
        }

        .spoiler {
            background-color: #252525 !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        .spoiler-header {
            background-color: #252525 !important;
            color: #b0b0b0 !important;
            border-color: #444444 !important;
        }

        .spoiler-content {
            background-color: #252525 !important;
            color: #e0e0e0 !important;
        }

        .stepactive {
            background-color: #3a3a1a !important;
            color: #e0e0e0 !important;
        }

        .stepinactive {
            background-color: #252525 !important;
            color: #b0b0b0 !important;
            border-color: #444444 !important;
        }

        .sortable-list li {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        table.mediainfo {
            border-color: #444444 !important;
        }

        table.mediainfo tr {
            background-color: #252525 !important;
        }

        table.mediainfo table {
            border-color: #444444 !important;
        }

        table.mediainfo table td {
            color: #e0e0e0 !important;
        }

        div.mediainfo {
            border-color: #444444 !important;
            background-color: #1f1f1f !important;
            color: #e0e0e0 !important;
        }

        #curtain {
            background-color: #000000 !important;
        }

        #lightbox {
            background-color: #1a1a1a !important;
            color: #e0e0e0 !important;
        }

        #lightbox-instructions {
            color: #999999 !important;
        }

        .geo-asn, .geo-city, .geo-subdivision {
            color: #999999 !important;
        }

        div.boxout {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        /* Sidebar styling - allgenres div */
        div#allgenres {
            background-color: #1f1f1f !important;
            color: #e0e0e0 !important;
        }

        div#allgenres table {
            background-color: #252525 !important;
        }

        div#allgenres tbody tr {
            background-color: #252525 !important;
        }

        div#allgenres tbody tr[style*="background-color:#fff"] {
            background-color: #2a2a2a !important;
        }

        div#allgenres td {
            background-color: #252525 !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        div#allgenres a:link,
        div#allgenres a:visited {
            color: #64b5f6 !important;
        }

        div#allgenres a:hover {
            color: #81c3f7 !important;
        }

        div#allgenres b {
            color: #e0e0e0 !important;
        }

        div#allgenres b[style*="color: purple"] {
            color: #bb86fc !important;
        }

        /* Additional dark mode adjustments */
        body, html {
            background-color: #1a1a1a !important;
        }

        button {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
            border-color: #444444 !important;
        }

        button:hover {
            background-color: #333333 !important;
        }

        select option {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
        }
    `;

  // Inject the dark mode styles
  GM_addStyle(darkModeCSS);
})();
