const test = document.getElementById("test");
test.addEventListener("click", async () => {
  await chrome.runtime.sendMessage({
    type: "block-list-update",
    block_list: ["https://www.reddit.com/"]
  });
});
