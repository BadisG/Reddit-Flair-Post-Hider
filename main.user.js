// ==UserScript==
// @name         Reddit Flair Post Hider
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Hides Reddit posts that match specific flairs
// @author       You
// @match        https://www.reddit.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // =========================================================
    //  CONFIGURATION — add or remove flair labels as you like
    // =========================================================
    const BANNED_FLAIRS = [
        "Question - Help",
    ];
    // =========================================================

    const normalise = s => s.trim().toLowerCase();
    const bannedSet = new Set(BANNED_FLAIRS.map(normalise));

    function hideMatchingPosts() {
        // Works for both old-reddit article cards and new shreddit cards
        document
            .querySelectorAll('article[data-post-id], div[data-testid="post-container"]')
            .forEach(card => {
                const flairEl = card.querySelector('[aria-label^="Flair:"], .flair-content');
                if (!flairEl) return;

                const label = normalise(flairEl.textContent);
                const matched = [...bannedSet].some(banned => label.includes(banned));

                if (matched) {
                    card.style.setProperty('display', 'none', 'important');
                }
            });
    }

    // Run on load, then watch for dynamically injected posts (infinite scroll, etc.)
    hideMatchingPosts();

    const observer = new MutationObserver(hideMatchingPosts);
    observer.observe(document.body, { childList: true, subtree: true });
})();
