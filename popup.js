const toggle = document.getElementById('toggle');

chrome.storage.local.get('enabled').then(({ enabled = true }) => {
  toggle.checked = enabled;
});

toggle.addEventListener('change', async () => {
  const enabled = toggle.checked;
  await chrome.storage.local.set({ enabled });
  await chrome.declarativeNetRequest.updateEnabledRulesets(
    enabled
      ? { enableRulesetIds: ['ruleset_1'] }
      : { disableRulesetIds: ['ruleset_1'] }
  );
});