const AD_SELECTORS = [
  'ins.adsbygoogle',
  '[id^="google_ads"]',
  '[id^="div-gpt-ad"]',
  'iframe[src*="doubleclick.net"]',
  'iframe[src*="googlesyndication.com"]',
  '.ad-banner',
  '.ad-container',
  '.advert',
  '[aria-label="advertisement" i]'
];

chrome.storage.local.get('enabled').then(({ enabled = true }) => {
  if (!enabled) return;
  const style = document.createElement('style');
  style.textContent = AD_SELECTORS.join(',') + '{display:none !important;}';
  (document.head || document.documentElement).appendChild(style);
});