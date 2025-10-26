chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "MENU_ROOT",
    title: "Facefacts...",
    contexts: ["all"]
  });
  chrome.contextMenus.create({
    id: "MENU_SHOW_INGRED",
    title: "Show Ingredient",
    parentId: "MENU_ROOT",
	contexts: ["all"]
  });
  chrome.contextMenus.create({
    id: "MENU_SHOW_SIMILAR",
    title: "Show Similar Product",
    parentId: "MENU_ROOT",
	contexts: ["all"]
  });
  chrome.storage.local.set({ 'GEMINI_API_KEY': 'AIzaSyDvLjWrILm9j9osr05d90RXx05t_vwD8NY' }, () => {
  });
   chrome.storage.local.set({ 'GEMINI_API_URL': 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent' }, () => {
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "MENU_SHOW_INGRED") {
	const selectedText = info.selectionText;
	console.log('@@@ :'+selectedText);
    chrome.windows.create({
      url: chrome.runtime.getURL("showIngr.html?var1="+selectedText+"&var2=MENU_SHOW_INGRED"),
      type: "popup",
      width: 400,
      height: 300
    });
  }
  if (info.menuItemId === "MENU_SHOW_SIMILAR") {
	const selectedText = info.selectionText;
	console.log('@@@ :'+selectedText);
    chrome.windows.create({
      url: chrome.runtime.getURL("showIngr.html?var1="+selectedText+"&var2=MENU_SHOW_SIMILAR"),
      type: "popup",
      width: 400,
      height: 300
    });
  }
});