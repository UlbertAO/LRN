# Chrome Extensions

Chrome extensions are powerful mini-applications that enhance the capabilities of the Chrome browser, offering users customization, automation, and new functionalities right in their browsing experience.

Chrome extensions are like handy little tools that let you customize your browser to do more, whether it’s boosting productivity, staying secure online, or just making things more fun. From blocking annoying ads to managing your passwords or changing how websites look, these add-ons give both users and developers a lot of power.

Learning how these work, a blend of web technologies and browser APIs, opens doors to endless possibilities.

### What Are Chrome Extensions?

Chrome extensions are browser add-ons created using web technologies: HTML, CSS, and JavaScript.
Like web apps, extensions interact with browser internals through specialized APIs, but they run isolated from the main web content for security and stability.

- Extensions are installed from the Chrome Web Store or sideloaded in developer mode.
- Once installed, their icon appears in the Chrome toolbar, providing quick access.

### Key Features

- **Popups**: Provide interactive UIs on click, built as HTML files styled by CSS and powered by JavaScript.
- **Background capability**: Extensions detect events and respond even when the popup isn’t open.
- **Webpage interaction**: Content scripts can read and modify webpages on the fly.

### Execution Contexts in Chrome Extensions

Chrome extensions run code in multiple execution contexts, each with distinct capabilities and limitations.
Context is crucial because it defines what your code can interact with:

**Popup Context**

- Runs JavaScript inside the extension’s popup UI (HTML).
- Can manipulate only the popup’s DOM, not the underlying webpage.
- Example: Changing the popup’s background color does not affect the active tab’s webpage.

**Service Worker Context (Background)**

- JavaScript runs in a persistent, environment separate from any browser tab.
- Handles events such as user clicks or network interception. Like a backstage manager, it coordinates actions but doesn’t appear on-screen.
- Example: Responding to the extension icon being clicked by executing code in the active tab.

**Content Script Context**

- Injected JavaScript runs directly in the context of the webpage.
- Can manipulate the page’s DOM, add/remove elements, and read/write data.
- Requires permissions defined in the extension’s manifest.
- Example: Dynamically changing the webpage’s background color or scraping information.

### Loading Extensions for Testing

- Open Chrome’s extensions page: chrome://extensions/ OR click on manage extensions.
- Enable Developer Mode.
- Select "Load Unpacked" and choose your project folder containing your extension files.

## Building Your First Chrome Extension

### Empty Extension

Goal is to create a minimal Chrome extension with a manifest file.

1. Create a Project Folder:
   Open Visual Studio Code and create a new empty folder.

2. Create manifest.json:
   The manifest file is the core configuration file for a Chrome extension.
   Minimum required properties: manifest_version (3 for recent versions), name, version.

Example manifest.json:

```json
{
  "manifest_version": 3,
  "name": "My Extension",
  "version": "1.0.0"
}
```

3. Load the Extension & Test:
   Go to chrome://extensions/ OR click on manage extensions.
   Click Load Unpacked and select the folder containing manifest.json.
   The extension appears in the Chrome toolbar with the name “My Extension” and version “1.0.0”.

**Result**: A basic extension that does nothing but is recognized by Chrome.

Note: The manifest file schema is detailed at https://developer.chrome.com/docs/extensions/mv3/manifest/.

### Adding an Icon

Goal is to add a visual icon to the extension.

1. Add an Icon File:
   Place a 32x32 pixel PNG image (e.g., icon32.png) in the project folder.
2. Update manifest.json:
   Add an icons property to specify the icon file.
   Example:

```
{
  "manifest_version": 3,
  "name": "My Extension",
  "version": "1.0.0",
  "icons": {
    "32": "icon32.png"
  }
}
```

3. Reload the Extension:
   In chrome://extensions/, click the refresh button for the extension.
   The extension now displays the specified icon in the Chrome toolbar.

**Result**: The extension has a custom icon, improving its visual identity.

### Adding Functionality with Scripts

Goal is to add a background script to execute JavaScript when the extension is clicked.

1.  Create a Background Service Worker:
    Create a file named service-worker.js in the project folder.
    Use the Chrome API to listen for a click event on the extension and execute a script.
    Example service-worker.js:

    ```
    chrome.action.onClicked.addListener((tab) => {
    chrome.scripting.executeScript({
     target: { tabId: tab.id },
     func: () => {
       alert("Hello from my extension!");
     }
    });
    });
    ```

    This script listens for a click on the extension icon and displays an alert in the active tab.

2.  Update manifest.json:
    Add a background property to specify the service worker.
    Add an empty action property to enable the chrome.action API.
    Add permissions and host_permissions to allow scripting and access to all URLs.
    Example:
    ```
    {
    "manifest_version": 3,
    "name": "Adding a Script",
    "version": "1.0.0",
    "icons": {
    "32": "icon32.png"
    },
    "background": {
    "service_worker": "service-worker.js",
    "type": "module"
    },
    "action": {},
    "permissions": ["scripting"],
    "host_permissions": ["http://*/*", "https://*/*"]
    }
    ```
3.  Test the Extension:
    Reload the extension in chrome://extensions/.
    Navigate to a webpage (e.g., example.com).
    Click the extension icon in the toolbar.

**Result**: An alert displays “Hello from my extension!” on the active webpage.

Notes:

- The scripting permission allows the use of chrome.scripting.
- The host_permissions (`http://*/*`, `https://*/*`) allow the script to run on any webpage. For production, specify specific URLs to limit permissions.
- If the service worker crashes, use the DevTools (accessible via the service worker link in chrome://extensions/) for debugging.

### Building a Popup UI

Goal is to replace the alert with a popup UI containing a button that triggers the script.

1. Create index.html:
   Create an HTML file for the popup UI.
   Example index.html:

   ```
   <!DOCTYPE html>
   <html lang="en">
   <head>
   <meta charset="UTF-8">
   <title>Extension Title</title>
   </head>
   <body>
   <h1>Hello</h1>
   <button id="myButton">Click me</button>
   <script src="index.js"></script>
   </body>
   </html>
   ```

   Includes a header, a button, and a script tag for index.js.
   Note: Inline scripts are not allowed in Chrome extension popups, use external script files.

2. Create index.js:
   Add JavaScript to handle the button click and execute a script in the active tab.
   Example index.js:

   ```
   function sayHello() {
   chrome.tabs.query({ active: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => {
        alert("Hello from my extension!");
      }
    });
   });
   }
   document.getElementById("myButton").addEventListener("click", sayHello);

   ```

   Queries the active tab and executes an alert when the button is clicked.

3. Update manifest.json:
   Remove the background property (no longer needed).
   Add a default_popup property to the action object to specify the popup HTML.
   Example:

   ```
   {
   "manifest_version": 3,
   "name": "Adding a Popup",
   "version": "1.0.0",
   "icons": {
    "32": "icon32.png"
   },
   "action": {
    "default_popup": "index.html"
   },
   "permissions": ["scripting"],
   "host_permissions": ["http://*/*", "https://*/*"]
   }

   ```

4. Test the Extension:
   Reload the extension in chrome://extensions/.
   Navigate to a webpage (e.g., example.com).
   Click the extension icon to open the popup.
   Click the “Click me” button in the popup.

**Result**: The popup displays with a “Hello” header and a button. Clicking the button shows the alert on the webpage.

Notes:

- The document object in index.js refers to the popup’s DOM, not the webpage’s.
- The chrome.tabs.query API retrieves the active tab, and chrome.scripting.executeScript runs the script in the webpage’s context.

### Modern Development: Vite, TypeScript, and React

Goal is to rebuild the extension using Vite, TypeScript, and React for a more robust development experience.

1. Set Up a Vite Project:
   In a new directory, run `npm create vite@latest`
   Add project name, choose React and TypeScript as the framework and variant.
   Run npm install and npm run dev to start the development server.
   Run npm run build to generate the production build in the dist folder.

2. Create manifest.json in the Public Folder:
   Place manifest.json in the public folder so it’s copied to the dist folder during the build.
   Example:

   ```
   {
   "manifest_version": 3,
   "name": "My Vite Extension",
   "version": "1.0.0",
   "icons": {
    "32": "icon32.png"
   },
   "action": {
    "default_popup": "index.html"
   },
   "permissions": ["scripting"],
   "host_permissions": ["http://*/*", "https://*/*"]
   }
   ```

   Copy icon32.png to the public folder.
   Run npm run build to include manifest.json and icon32.png in the dist folder.

3. Load the Vite Extension:
   In chrome://extensions/, remove the previous extension.
   Click Load Unpacked and select the dist folder.

**Result**: The extension loads with the name “My Vite Extension” and the specified icon.

4. Modify the React Component:
   Open src/App.tsx and update the default Vite app to include a button that triggers a script.
   Install TypeScript types for the Chrome API: `npm install @types/chrome` so typescript knows about chromeAPIs  
   Example App.tsx:

   ```
   import { useState } from 'react';
   import './App.css';
   function App() {
   const [color, setColor] = useState('#ffffff');

   const onClick = async () => {
   const [tab] = await chrome.tabs.query({ active: true });
   chrome.scripting.executeScript({
   target: { tabId: tab.id! },
   func: (args: { color: string }) => {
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
   ```

Key Changes:

- Add a useState hook to manage the selected color.
- Add an HTML5 `<input type="color">` for the color picker.
- Update the onClick function to set the webpage’s background color to the selected color.
- Use args to pass the color variable to the content script, as variables in the popup context are not accessible in the webpage context.
- Specify `<string>` as a generic type for executeScript to satisfy TypeScript.

5. Build and Test:
   Run `npm run build` to update the dist folder.
   Reload the extension in chrome://extensions/.
   Navigate to a webpage (e.g., example.com).
   Click the extension icon to open the popup.
   Select a color using the color picker and click the “Click me” button.
   Result: The webpage’s background color changes to the selected color.

Notes:

- The dist folder contains the bundled application, including index.html, assets, and manifest.json.
- Changes to manifest.json in the public folder require running npm run build to update the dist folder.
- The color picker’s value is stored in React state and passed to the content script via the args parameter.
