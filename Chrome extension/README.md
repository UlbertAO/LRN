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
