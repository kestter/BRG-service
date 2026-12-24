const measurementId = import.meta.env.VITE_GA_ID;

/** Loads Google Analytics 4 only when a measurement ID is configured. */
export function initAnalytics() {
  if (!measurementId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

export function trackEvent(name, parameters) {
  window.gtag?.('event', name, parameters);
}
