// compat.js — minimal compatibility layer: ensure `browser.*` exists and wraps Chrome callbacks/promises
(function () {
    if (typeof window.browser !== 'undefined') return;
    if (typeof window.chrome === 'undefined') return;
    window.browser = {};
    try {
        // storage.local
        if (chrome.storage && chrome.storage.local) {
            browser.storage = { local: {} };
            browser.storage.local.get = function (keys, cb) {
                if (typeof cb === 'function') return chrome.storage.local.get(keys, cb);
                return new Promise(function (resolve) { chrome.storage.local.get(keys, resolve); });
            };
            browser.storage.local.set = function (obj, cb) {
                if (typeof cb === 'function') return chrome.storage.local.set(obj, cb);
                return new Promise(function (resolve) { chrome.storage.local.set(obj, resolve); });
            };
            browser.storage.local.remove = function (keys, cb) {
                if (typeof cb === 'function') return chrome.storage.local.remove(keys, cb);
                return new Promise(function (resolve) { chrome.storage.local.remove(keys, resolve); });
            };
            // onChanged event passthrough
            if (chrome.storage.onChanged) browser.storage.onChanged = chrome.storage.onChanged;
        }
        // tabs
        if (chrome.tabs) {
            browser.tabs = {};
            browser.tabs.query = function (queryInfo, cb) {
                if (typeof cb === 'function') return chrome.tabs.query(queryInfo, cb);
                return new Promise(function (resolve) { chrome.tabs.query(queryInfo, resolve); });
            };
            browser.tabs.sendMessage = function (tabId, message, cb) {
                if (typeof cb === 'function') return chrome.tabs.sendMessage(tabId, message, cb);
                return new Promise(function (resolve, reject) {
                    try { chrome.tabs.sendMessage(tabId, message, resolve); } catch (e) { reject(e); }
                });
            };
        }
        // runtime
        if (chrome.runtime) {
            browser.runtime = {};
            browser.runtime.sendMessage = function (message, cb) {
                if (typeof cb === 'function') return chrome.runtime.sendMessage(message, cb);
                return new Promise(function (resolve) { chrome.runtime.sendMessage(message, resolve); });
            };
            browser.runtime.onMessage = chrome.runtime.onMessage;
        }
        // action / browserAction
        browser.action = chrome.action || chrome.browserAction || {};
    } catch (e) {
        // fail silently — best-effort shim only
    }
})();
