const rules_div = document.getElementById("rules");
const add_rule_btn = document.getElementById("add-rule");
const clear_rules_btn = document.getElementById("clear-rules");

let block_list = await chrome.runtime.sendMessage({type: "get-block-list"});

//blist: [str]
async function setBlockedList(blist) {
  await chrome.runtime.sendMessage({
    type: "set-block-list",
    block_list: blist
  });
}

block_list.forEach((blocked_url) => {
  rules_div.innerHTML += `<input type="text" value="${blocked_url}"></input>`;
});

add_rule_btn.addEventListener("click", () => {
  const inputs = document.querySelectorAll("#rules > input");
  if (inputs.length !== 0)
    setBlockedList([...inputs].map(i => i.value));

  const lastinput = document.querySelector("#rules > input:last-of-type");
  if (lastinput === null || lastinput.value !== "") 
    rules_div.appendChild(document.createElement("input"));
});

clear_rules_btn.addEventListener("click", () => {
  block_list = [];
  setBlockedList(block_list);
});
