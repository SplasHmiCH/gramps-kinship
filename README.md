<p align="center">
  <a href="https://varunsudarshan.github.io/gramps-kinship/"><img src="docs/banner.svg" alt="Kinship for Gramps Web" width="100%"></a>
</p>

<p align="center">
  <strong>A modern family tree for Gramps Web</strong><br>
  Select anyone to see who’s related to them. Add relatives right from their card.
</p>

<p align="center">
  <a href="https://varunsudarshan.github.io/gramps-kinship/"><strong>Live demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/varunsudarshan/gramps-kinship/releases/download/v1.1.1/kinship-1.1.1.zip">Download v1.1.1</a>
  &nbsp;·&nbsp;
  <a href="#installation">Install</a>
</p>

[![Kinship showing four generations, with Ira Mehta selected and her relatives in the side panel](docs/kinship.png)](https://varunsudarshan.github.io/gramps-kinship/)

## See the family from anyone’s point of view

In the [live demo](https://varunsudarshan.github.io/gramps-kinship/), **Ira Mehta** is in focus. Her brother Nikhil is beside her, her parents are above her, and her children are below.

Select **Dev Mehta**, Ira’s father. The chart redraws around Dev. Nikhil now appears alongside Ira under **Children**. The side panel groups everyone by their relationship to the person in focus, so you can tell who’s who without following lines across the chart.

[![Dark mode with Dev in focus. His parents Vikram and Tara, partner Maya, and children Ira and Nikhil are listed in the side panel.](docs/focus.png)](https://varunsudarshan.github.io/gramps-kinship/)

## Add relatives right on the tree

Click **+** on any person’s card to add a parent, sibling, partner or child. Choose **New person** or **Link existing**. If someone has multiple partners, you can choose which family the new relative belongs to.

**Try it yourself.** Click **+** on Ira’s card, select **Child**, and enter a name. The new card appears alongside Leela and Kabir. The demo uses a fictional family and resets when you reload.

| Add a child | See how two people are related |
| --- | --- |
| ![Adding Priya Sen as a child of Ira Mehta and Arjun Sen](docs/add-relative.png) | ![Relationship path from Ira through her father Dev to her grandfather Vikram](docs/path.png) |
| Already have a record for this person? Check their Gramps ID before linking. | Choose **Find relationship path** and search for a second person. Select any step to focus on that branch. |

## Explore at your own pace

- **Light and dark modes.** Switch themes in the toolbar or expand the tree to fill your screen. [See the mobile layout](docs/mobile.png).
- **Quick search.** Press <kbd>/</kbd> to find someone by name or Gramps ID. Use **Previous person** to retrace your steps.
- **Three views.** Switch between **Family**, **Ancestors** and **Descendants**. Show up to five generations in each direction.
- **Touch and mouse controls.** Drag to pan, pinch or scroll to zoom, and choose **Fit tree** to see the whole branch.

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
