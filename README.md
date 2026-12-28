# Kinship for Gramps Web

Kinship is an interactive relationship tree for Gramps Web 26.12.1 and plugin API 1.0. Find a person, trace how two people are related, or add relatives directly from the chart.

![Kinship showing a fictional family](preview.png)

Open [demo.html](demo.html) locally to try the plugin with sample records. Demo edits last until the page reloads.

## Install

1. Serve the included `mirror/` directory at `/kinship-mirror/` on your Gramps Web origin. For Docker, mount it read-only at `/app/static/kinship-mirror`.
2. Merge [config.example.js](config.example.js) into your frontend `config.js`, preserving any other configured mirrors. The Docker image serves this file from `/app/static/config.js`.
3. As a tree owner, open **Settings → Plugins**, install **Kinship** and enable its sidebar entry.
4. Sign in with a single-tree account and enable **Load** in each browser. Open **Kinship** from the sidebar or visit `/plugin/kinship/tree`. Gramps Web prevents server administrators with cross-tree access from running plugins.

## Use

- In Kinship's **Find a person** field, search by name or ID. Click or tap a match, or use the arrow keys and Enter, to open Family view for that person. Back returns to the previous person. The site-wide Gramps search still opens individual records.
- Click a card to focus its family. Click **+** to create a person or choose **Link existing**. A family selector distinguishes multiple partners. A separate family is available for a new partner or a child with a different parent.
- Use **/** to search by name or ID, the connected nodes icon to trace a relationship path, and Home or Back to return. Pinch anywhere on the tree, including on cards, to zoom around the midpoint of your fingers. Drag with one finger to pan, scroll to zoom, or choose Fit. The selected person's immediate relatives also appear in the panel.
- Family shows the selected person's direct ancestors and descendants up to the chosen depth, plus their siblings and partners. Focus another person to explore their branch. The path finder uses visible family records, including sibling and partner links. It does not infer biological relationships.
- New families and people are submitted together. Adding a new person to an existing family needs two requests. If linking fails after creation, check the family and link the saved person instead of creating another. The plugin checks for family changes before saving. As with other Gramps edits, avoid simultaneous updates to the same family.
- Home follows the Gramps Web home person. The account's linked person is its default where a browser hasn't selected another home. Theme, view and zoom are temporary.
- Viewers can explore. Adding relatives requires both AddObject and EditObject. Kinship only calls the host API. No remote fonts, analytics, external storage, credentials or genealogy records are bundled.

## Development

For browser tests, set `CDP_URL` to a disposable Chromium debugging endpoint and `DEMO_URL` to the built demo as seen by that browser. Run `node tests/search.js` and `node tests/touch.js`.

Run `npm ci`, `npm test` and `npm run build`. The separate integration test `node tests/sandbox.js` writes fictional records. Set `TEST_URL`, `TEST_USERNAME` and `TEST_PASSWORD` for an isolated disposable Gramps Web container on the Docker bridge with a test Editor account. Never point it at a real family tree.

The build creates an ES module, manifest and mirror index in `mirror/`. Releases are pinned by SHA-256. The mirror uses the first 40 hex digits as its release directory. Keep older release directories for users on older versions. Bump the manifest version before publishing a new build. Rebuilding alone does not update the installed hash in Gramps.

To update, verify the site's index and use the plugin update action in Settings as a tree owner. Review and approve the new code in each browser. To disable Kinship for one user, turn off **Load** and reload. To remove it tree-wide, uninstall it in plugin settings.
