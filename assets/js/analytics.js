// Site analytics with PostHog, adapted from the Xilo marketing site.
//
// Loads a pinned, integrity-checked posthog-js build served from this site, reports page views
// automatically, and reports clicks on elements carrying data-track="<name>" as cta_clicked.
// Analytics must never break the page, so every step swallows failures.
//
// Consent: until the visitor accepts, PostHog keeps its state in memory only, so no cookie or
// browser storage is written and each page view is anonymous and unlinked. Accepting switches
// to a first-party cookie. The choice is stored in the ia_analytics_consent cookie and can be
// changed from the footer.
(function () {
  var config = window.iaAnalytics;
  if (!config || !config.key || !config.api_host) return;

  var consentCookie = 'ia_analytics_consent';
  var consentPersistence = 'localStorage+cookie';

  function readConsent() {
    try {
      var match = document.cookie.match(/(?:^|;\s*)ia_analytics_consent=(granted|denied)(?:;|$)/);
      if (match) return match[1];
    } catch (e) { /* ignore */ }
    return null;
  }

  function writeConsent(value) {
    try {
      document.cookie = consentCookie + '=' + value + '; Max-Age=31536000; Path=/; SameSite=Lax' +
        (window.location.protocol === 'https:' ? '; Secure' : '');
    } catch (e) { /* ignore */ }
  }

  // Self-hosted copy of posthog-js@1.453.2/dist/array.js (see scripts/vendor-assets.sh).
  var sdkUrl = '/assets/lib/posthog-js-1.453.2/array.js';
  var sdkIntegrity = 'sha384-pRYvWGKjlNdifx1HupWFKCUEZjpXF7rut5aJwOU79Dh9ne9BlBHpRvzc5y381FRH';
  var client = null;
  var pending = [];

  function capture(event, properties) {
    try {
      if (client) {
        // sendBeacon survives the navigation that most tracked clicks trigger.
        client.capture(event, properties, { transport: 'sendBeacon' });
      } else if (pending.length < 20) {
        pending.push([event, properties]);
      }
    } catch (e) { /* ignore */ }
  }

  function destination(href) {
    try {
      var url = new URL(href, window.location.href);
      return url.protocol === 'mailto:' ? 'mailto' : url.host + url.pathname;
    } catch (e) {
      return null;
    }
  }

  document.addEventListener('click', function (event) {
    var target = event.target instanceof Element ? event.target.closest('[data-track]') : null;
    if (!target) return;
    capture('cta_clicked', {
      cta: target.getAttribute('data-track'),
      destination: target.href ? destination(target.href) : null,
      page: window.location.pathname
    });
  });

  var script = document.createElement('script');
  script.src = sdkUrl;
  script.integrity = sdkIntegrity;
  script.crossOrigin = 'anonymous';
  script.async = true;
  script.onload = function () {
    try {
      window.posthog.init(config.key, {
        api_host: config.api_host,
        person_profiles: 'identified_only',
        // $pageview and $pageleave are captured automatically; query strings stay so UTM
        // parameters are attributed.
        capture_pageview: true,
        capture_pageleave: true,
        persistence: readConsent() === 'granted' ? consentPersistence : 'memory',
        autocapture: false,
        disable_session_recording: true,
        disable_surveys: true,
        advanced_disable_flags: true,
        loaded: function (posthog) {
          client = posthog;
          pending.splice(0).forEach(function (item) { capture(item[0], item[1]); });
        }
      });
    } catch (e) { /* ignore */ }
  };
  document.head.appendChild(script);

  function applyConsent(value) {
    writeConsent(value);
    try {
      if (client) client.set_config({ persistence: value === 'granted' ? consentPersistence : 'memory' });
    } catch (e) { /* ignore */ }
    if (value !== 'granted') clearPostHogStorage();
  }

  // Remove cookies and storage left from an earlier "accept" when the visitor withdraws consent.
  function clearPostHogStorage() {
    try {
      document.cookie.split(';').forEach(function (cookie) {
        var name = cookie.split('=')[0].trim();
        if (name.indexOf('ph_') !== 0) return;
        var host = window.location.hostname;
        var parent = host.split('.').slice(-2).join('.');
        [host, '.' + parent].forEach(function (domain) {
          document.cookie = name + '=; Max-Age=0; path=/; domain=' + domain + '; SameSite=Lax';
        });
        document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
      });
      Object.keys(window.localStorage).forEach(function (key) {
        if (key.indexOf('ph_') === 0) window.localStorage.removeItem(key);
      });
    } catch (e) { /* ignore */ }
  }

  function showBanner() {
    if (document.getElementById('consent-banner')) return;
    var banner = document.createElement('section');
    banner.id = 'consent-banner';
    banner.className = 'consent-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie choice');
    banner.innerHTML =
      '<p class="consent-copy mb-0">I count visits without cookies. ' +
      'With your OK, I also set an analytics cookie to see how visitors move through the site.</p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="btn btn-ia-outline btn-nav consent-decline">No thanks</button>' +
      '<button type="button" class="btn btn-ia btn-nav consent-accept">Allow cookie</button>' +
      '</div>';
    banner.querySelector('.consent-accept').addEventListener('click', function () {
      applyConsent('granted');
      banner.remove();
    });
    banner.querySelector('.consent-decline').addEventListener('click', function () {
      applyConsent('denied');
      banner.remove();
    });
    document.body.appendChild(banner);
  }

  function ready() {
    if (!readConsent()) showBanner();
    document.querySelectorAll('[data-consent-settings]').forEach(function (button) {
      button.hidden = false;
      button.addEventListener('click', showBanner);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else {
    ready();
  }
})();
