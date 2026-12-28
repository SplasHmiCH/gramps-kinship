<p align="center">
  <a href="https://varunsudarshan.github.io/gramps-kinship/"><img src="docs/banner.svg" alt="Kinship for Gramps Web" width="100%"></a>
</p>

<p align="center">
  <strong>Explore your family tree and add relatives directly from the chart.</strong>
</p>

<p align="center">
  <a href="https://varunsudarshan.github.io/gramps-kinship/"><strong>Live demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/varunsudarshan/gramps-kinship/releases/download/v1.1.1/kinship-1.1.1.zip">Download v1.1.1</a>
  &nbsp;·&nbsp;
  <a href="#installation">Install</a>
</p>

[![Kinship showing four generations, with Ira Mehta selected and her relatives in the side panel](docs/kinship.png)](https://varunsudarshan.github.io/gramps-kinship/)

**Try it in the [demo](https://varunsudarshan.github.io/gramps-kinship/).** Click the **+** on Ira Mehta’s card, choose **Child**, and add a name. The new card appears alongside Leela and Kabir. The demo uses a fictional family, needs no account, and resets when you reload.

## Explore a branch

- **Find anyone.** Press <kbd>/</kbd> and enter a name or Gramps ID. Pick a result to open their family. Use **Previous person** to retrace your steps or **Home person** to return home.
- **Change the view.** Choose **Family**, **Ancestors** or **Descendants** and show up to five generations in each direction. Select any card to explore that person’s branch.
- **Move around.** Drag to pan, pinch or scroll to zoom, and choose **Fit tree** to see the whole branch. [See the mobile layout in dark mode](docs/mobile.png).

## Add relatives and trace connections

| Add a relative | Find a relationship path |
| --- | --- |
| Choose a parent, sibling, partner or child. If they’re already in Gramps, use **Link existing** and check their ID. | Select a person, choose **Find relationship path** in the toolbar, then search for someone else. |
| ![Adding Priya Sen as a child of Ira Mehta and Arjun Sen](docs/add-relative.png) | ![The path from Ira through her father Dev to her grandfather Vikram](docs/path.png) |
| For people with multiple partners, choose the family the new relative belongs to. | The shortest path follows recorded family links, including partners and siblings. Select any step to explore that branch. |

**Privacy and permissions.** Kinship reads the people and families visible to your Gramps Web account into browser memory. Edits go to your own Gramps Web server. Kinship sends no family records to the public demo or to analytics services.

## Installation

Tested with **Gramps Web 26.12.1** and **plugin API 1.0**. Kinship uses a **self-hosted plugin mirror**. The official registry does not list it.

### 1. Server administrator · Host the plugin

[Download the installation ZIP](https://github.com/varunsudarshan/gramps-kinship/releases/download/v1.1.1/kinship-1.1.1.zip) and extract it. The [release](https://github.com/varunsudarshan/gramps-kinship/releases/latest) includes the ready-to-serve `mirror/` directory, an example configuration, the standalone bundle and an offline demo.

Serve `mirror/` at `/kinship-mirror/` on the same HTTPS origin as Gramps Web. To use only Kinship’s mirror, start with [config.example.js](config.example.js). To keep the official mirror available too, use both entries below. Merge these settings into your frontend `config.js` to preserve any existing configuration.

```js
window.grampsjsConfig = {
  pluginsEnabled: true,
  pluginMirrors: [
    { name: 'Gramps Web', url: 'https://plugins.grampsweb.org' },
    { name: 'Kinship', url: new URL('/kinship-mirror', location.origin).href },
  ],
}
```

<details>
<summary><strong>Docker Compose setup</strong></summary>

Place `mirror/` and `config.js` beside your Compose file. Add these two mounts to the Gramps Web service’s existing `volumes` list. Keep all current database and media mounts.

```yaml
- ./mirror:/app/static/kinship-mirror:ro
- ./config.js:/app/static/config.js:ro
```

Apply the Compose changes. If your service is named `grampsweb`, run `docker compose up -d --no-deps grampsweb`. This can briefly restart the web service.

</details>

Open `/kinship-mirror/index.json` on your Gramps Web site. Check that it returns JSON containing `local/kinship`.

### 2. Tree owner · Install Kinship

Open **Settings → Plugins**, install **Kinship**, and enable its sidebar entry.

### 3. Each user · Load the tree

Sign in with a single-tree account. In **Settings → Plugins**, turn on **Load** for Kinship. Open **Kinship** from the sidebar or visit `/plugin/kinship/tree`. Approve the plugin in each browser you use.

## Troubleshooting

<details>
<summary><strong>Kinship is missing from the sidebar</strong></summary>

Check the mirror URL, the owner’s sidebar setting and the **Load** switch in this browser. Gramps Web blocks plugins for server administrators with cross-tree access. Use a single-tree account to open the view.

</details>

<details>
<summary><strong>I can see the tree but there’s no + button</strong></summary>

Adding relatives requires both `AddObject` and `EditObject`. An Editor account has both permissions. Viewers can still explore the tree.

</details>

<details>
<summary><strong>A person was saved but the family link failed</strong></summary>

Adding a new person to an existing family takes two requests. Search for the saved person and use **Link existing** to retry the second step. Check their ID first to avoid creating a duplicate.

</details>

<details>
<summary><strong>How do I update Kinship?</strong></summary>

Deploy the new mirror files and keep earlier release directories. The tree owner can then update Kinship in **Settings → Plugins**. Each user approves the updated version in their browser.

</details>

## Development

```sh
npm ci
npm test
npm run build
```

The build produces `dist/plugin.js`, the self-hosted mirror and `demo.html`. Open the demo locally to try changes with fictional records.

<details>
<summary><strong>Browser and integration tests</strong></summary>

Set `CDP_URL` to a disposable Chromium debugging endpoint and `DEMO_URL` to the demo URL visible to that browser. Run `node tests/search.js` and `node tests/touch.js`.

The integration test `node tests/sandbox.js` writes fictional records. Use an isolated disposable Gramps Web container on the Docker bridge. Set `TEST_URL`, `TEST_USERNAME` and `TEST_PASSWORD` for a test Editor account.

</details>

[Report a bug or request a feature](https://github.com/varunsudarshan/gramps-kinship/issues/new) · [MIT license](LICENSE) · [Third-party notices](https://github.com/varunsudarshan/gramps-kinship/releases/download/v1.1.1/THIRD_PARTY_LICENSES.txt)
