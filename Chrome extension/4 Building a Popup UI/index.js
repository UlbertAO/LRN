function sayHello() {
  chrome.tabs.query({ active: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => {
        alert("Hello from my extension! (from popup)");
      },
    });
  });
}

document.getElementById("myButton").addEventListener("click", sayHello);
