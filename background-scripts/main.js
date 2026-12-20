chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "block-list-update") {
    console.log("update detected");
  }
});
