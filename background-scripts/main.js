let block_list = [];

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case "set-block-list":
      block_list = message.block_list;
      break;

    case "get-block-list":
      sendResponse(block_list);
      break;
  }
  return true;
});
