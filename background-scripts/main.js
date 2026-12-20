async function blockSites(urls) {
  const old_rules = await browser.declarativeNetRequest.getDynamicRules();
  const old_ids = old_rules.map(rule => rule.id);
  let rules = [];

  for (let i=0; i<urls.length; i++) {
    rules.push({
      id: i+1,
      priority: 1,
      action: { type: "block" },
      condition: {
        regexFilter: urls[i],
        resourceTypes: ["main_frame"]
      }
    });
  }

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: old_ids,
    addRules: rules
  });
}

chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  switch (message.type) {
    case "set-block-list":
      blockSites(message.block_list);
      break;

    case "get-block-list":
      const old_rules = await browser.declarativeNetRequest.getDynamicRules();
      const urls = old_rules.map(rule => rule.condition.regexFilter);
      sendResponse(urls);
      break;
  }
  return true;
});
