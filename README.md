# Kinship for Gramps Web

Explore a family tree, trace the connection between two people, and add relatives without leaving the chart.

**[Try the interactive demo](https://varunsudarshan.github.io/gramps-kinship/)** · [Download the latest release](https://github.com/varunsudarshan/gramps-kinship/releases/latest) · [Installation](#installation)

[![Four generations of a fictional family in Kinship, with Ira Mehta selected](docs/kinship.png)](https://varunsudarshan.github.io/gramps-kinship/)

The demo runs in your browser with a fictional family. Try tracing a path from Ira Mehta to Vikram Mehta, or click **+** on a card to add a child. Reload to reset your edits. You can also open `demo.html` offline.

## Explore the tree

- **Find a person.** Press `/` and enter a name or Gramps ID. Click, tap or use the arrow keys and Enter to open their family. Back returns to the previous person.
- **Follow a branch.** Switch between Family, Ancestors and Descendants. Choose up to five generations in each direction. Select a card to focus on that person's branch.
- **Trace a relationship.** Choose the connected nodes icon and search for a second person. The path follows recorded family links, including siblings and partners.
- **Navigate on mobile.** Drag with one finger or pinch anywhere on the tree to zoom. On a desktop, drag the background or use the scroll wheel. Choose Fit to see the whole branch.

| Add a relative | Relationship path | Mobile view |
| --- | --- | --- |
| ![Choosing a family for a new child](docs/add-relative.png) | ![Path from Ira to her grandfather](docs/path.png) | <img src="docs/mobile.png" width="200" alt="Kinship in dark mode on a phone"> |

## Installation

Tested with **Gramps Web 26.12.1** and **plugin API 1.0**. Kinship is distributed through a self-hosted plugin mirror. It is not listed in the official plugin registry.

1. Download `kinship-1.1.1.zip` from the [release](https://github.com/varunsudarshan/gramps-kinship/releases/tag/v1.1.1) and extract it. The archive contains the complete `mirror/` directory, an example configuration and the standalone plugin bundle in `dist/`.
2. Serve `mirror/` at `/kinship-mirror/` on the same HTTPS origin as Gramps Web. Merge [config.example.js](config.example.js) into your frontend `config.js`. Keep existing settings and append the new mirror to any mirrors you already use.
3. For Docker, add these read-only mounts under the web service's existing `volumes` list. Adjust the host paths to match the extracted files.

   ```yaml
   - ./mirror:/app/static/kinship-mirror:ro
   - ./config.js:/app/static/config.js:ro
   ```

4. Apply the configuration and check that `/kinship-mirror/index.json` returns the plugin index. As a tree owner, open **Settings → Plugins**, install **Kinship** and enable its sidebar entry.
5. Sign in with a single-tree account and enable **Load** in each browser. Select **Kinship** in the sidebar or open `/plugin/kinship/tree`. Gramps Web blocks plugins for server administrators who have access to other trees.

To update, deploy the new mirror files, keep older release directories, then use the update action in plugin settings. Each browser must approve the new version.

## Editing and privacy

Kinship uses the signed-in user's Gramps Web permissions. Viewers can explore. Adding a relative requires both `AddObject` and `EditObject`. The plugin reads the visible people and families into memory and uses the host API for all writes. It sends no records to the demo site or analytics services.

- Click **+** to create a person or **Link existing** to connect an existing record. Check the Gramps ID when names match.
- Choose the family carefully when a person has multiple partners. You can also start a separate family for a new partner or child.
- When adding a new person to an existing family, Gramps saves the person and the link in two requests. If linking fails, check for the saved person before retrying. Avoid simultaneous edits to the same family.

## Development

```sh
npm ci
npm test
npm run build
```

The build writes `dist/plugin.js`, the mirror files and a self-contained demo. Run `node tests/search.js` and `node tests/touch.js` with `CDP_URL` set to a disposable Chromium debugging endpoint and `DEMO_URL` set to the demo URL visible to that browser.

The integration test `node tests/sandbox.js` writes fictional records. Use an isolated disposable Gramps Web container on the Docker bridge. Set `TEST_URL`, `TEST_USERNAME` and `TEST_PASSWORD` for a test Editor account.

## License

[MIT](LICENSE). The build includes third-party notices for Lit and Lucide.
