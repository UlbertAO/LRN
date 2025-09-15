import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("#ffffff");

  //   const onClick = async () => {
  //   const [tab] = await chrome.tabs.query({ active: true });
  //   chrome.scripting.executeScript({
  //     target: { tabId: tab.id! },
  //     func: () => {
  //       alert("alert is triggered");
  //     },
  //   });
  // };

  // const onClick = async () => {
  //   const [tab] = await chrome.tabs.query({ active: true });
  //   chrome.scripting.executeScript({
  //     target: { tabId: tab.id! },
  //     func: () => {
  //       document.body.style.backgroundColor = "red";
  //     },
  //   });
  // };

  const onClick = async () => {
    const [tab] = await chrome.tabs.query({ active: true });
    chrome.scripting.executeScript({
      target: { tabId: tab.id! },
      func: (args: { color: string }) => {
        console.log("args: ", args);
        document.body.style.backgroundColor = args.color;
      },
      args: [{ color: color }],
    });
  };

  return (
    <div>
      <h1>My Extension</h1>
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
      <button onClick={onClick}>Click me</button>
    </div>
  );
}

export default App;
