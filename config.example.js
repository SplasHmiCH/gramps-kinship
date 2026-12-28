// Merge these settings with any existing Gramps Web configuration.
window.grampsjsConfig = {
  pluginsEnabled: true,
  pluginMirrors: [
    { name: 'Kinship', url: new URL('/kinship-mirror', location.origin).href },
  ],
}
