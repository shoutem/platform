/**
 * Whether this configure run is for a Builder preview. Shoutem's build system
 * passes skipPreBuildActions for previews (native and web), and a preview is
 * never a release build. Release builds (store binaries, LiveUpdate releases)
 * embed the app configuration and need every step.
 *
 * Previews only ship the JS bundle, so steps whose output only ends up in the
 * native projects can be skipped for them.
 *
 * @param {Object} buildConfig The build configuration (config.json).
 * @returns {boolean}
 */
function isPreviewBuild(buildConfig) {
  return !!buildConfig.skipPreBuildActions && !buildConfig.release;
}

module.exports = isPreviewBuild;
